/**
 * Parser for the legal Markdown subset (front matter, ## and ### headings, one-line paragraphs
 * with **bold** and [links](/legal/<slug> or https://...), single-level - and 1. lists, and pipe
 * tables with 2 to 5 columns). Anything else throws a LegalContentError naming the file and line,
 * so a bad document stops the build (see check-content.ts) instead of rendering wrongly.
 *
 * No Vite APIs here: check-content.ts runs this module under Bun before `vite build`.
 */
import { LEGAL_CATALOG, LEGAL_SLUGS, type LegalGroupId } from "./catalog";
import { PRIVACY_OFFICER, SUPPORT_EMAIL } from "./company";

export interface LegalSpan {
  text: string;
  bold: boolean;
}

export type LegalInline =
  | { type: "text"; text: string; bold: boolean }
  | { type: "link"; href: string; spans: LegalSpan[] };

export interface LegalHeadingBlock {
  type: "heading";
  level: 2 | 3;
  id: string;
  /** Heading as plain text (link labels kept, markup dropped). */
  text: string;
  content: LegalInline[];
}

export type LegalBlock =
  | LegalHeadingBlock
  | { type: "paragraph"; content: LegalInline[] }
  | { type: "list"; ordered: boolean; start: number; items: LegalInline[][] }
  | { type: "table"; header: LegalInline[][]; rows: LegalInline[][][] };

export interface LegalFrontMatter {
  key: string;
  title: string;
  version: string;
  /** ISO date, e.g. 2026-12-08. */
  effective: string;
  /** ISO date, e.g. 2026-11-23. */
  updated: string;
  summary: string;
}

export interface LegalDocument extends LegalFrontMatter {
  slug: string;
  group: LegalGroupId;
  blocks: LegalBlock[];
}

export class LegalContentError extends Error {
  constructor(file: string, line: number, message: string) {
    super(`[legal content] ${file}:${line}: ${message}`);
    this.name = "LegalContentError";
  }
}

/** Placeholders the documents may use. Values are plain text, never links. */
const PLACEHOLDERS: Record<string, string> = {
  "{{SUPPORT_EMAIL}}": SUPPORT_EMAIL,
  "{{PRIVACY_OFFICER_EMAIL}}": PRIVACY_OFFICER.email,
};

const REQUIRED_FRONT_MATTER = [
  "key",
  "title",
  "version",
  "effective",
  "updated",
  "summary",
] as const;
const FRONT_MATTER_LINE = /^([a-z_]+): (.+)$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const PLACEHOLDER = /\{\{[^}]*\}\}/g;
const HTML = /<[a-zA-Z/!]/;
const HEADING = /^(#{2,3}) (\S.*)$/;
const ORDERED_ITEM = /^(\d+)\.\s+(\S.*)$/;
const SEPARATOR_CELL = /^:?-{3,}:?$/;

type ProblemAt = (message: string) => LegalContentError;

function unquote(value: string): string {
  const quoted = /^"(.*)"$/.exec(value) ?? /^'(.*)'$/.exec(value);
  return quoted ? quoted[1] : value;
}

function fillPlaceholders(text: string): string {
  return text.replace(PLACEHOLDER, (placeholder) => PLACEHOLDERS[placeholder] ?? placeholder);
}

function checkPlaceholders(text: string, at: ProblemAt): void {
  for (const placeholder of text.match(PLACEHOLDER) ?? []) {
    if (!(placeholder in PLACEHOLDERS)) {
      throw at(
        `unknown placeholder ${placeholder} (use ${Object.keys(PLACEHOLDERS).join(" or ")})`,
      );
    }
  }
}

function checkHref(href: string, at: ProblemAt): void {
  if (href.includes("{{")) {
    throw at("placeholders can't be used inside a link target; write them as plain text");
  }
  if (href.startsWith("https://") || href === "/legal") return;
  if (!href.startsWith("/legal/")) {
    throw at(`link target '${href}' must be /legal/<slug> or an https:// address`);
  }
  const slug = href.slice("/legal/".length).split("#")[0].split("?")[0];
  if (slug && !slug.startsWith("archive/") && !LEGAL_SLUGS.has(slug)) {
    throw at(`link to unknown document /legal/${slug}`);
  }
}

/** Splits text on ** markers, toggling bold. Returns the bold state after the text. */
function pushSpans(text: string, bold: boolean, push: (span: LegalSpan) => void): boolean {
  text.split("**").forEach((part, index) => {
    if (index > 0) bold = !bold;
    if (part) push({ text: fillPlaceholders(part), bold });
  });
  return bold;
}

function parseInline(source: string, at: ProblemAt): LegalInline[] {
  const out: LegalInline[] = [];
  const pushText = (span: LegalSpan) => {
    const previous = out[out.length - 1];
    if (previous?.type === "text" && previous.bold === span.bold) previous.text += span.text;
    else out.push({ type: "text", ...span });
  };
  let bold = false;
  let last = 0;
  for (const match of source.matchAll(LINK)) {
    const index = match.index ?? 0;
    bold = pushSpans(source.slice(last, index), bold, pushText);
    const [whole, label, href] = match;
    checkHref(href, at);
    const spans: LegalSpan[] = [];
    bold = pushSpans(label, bold, (span) => spans.push(span));
    out.push({ type: "link", href, spans });
    last = index + whole.length;
  }
  bold = pushSpans(source.slice(last), bold, pushText);
  if (bold) throw at("unbalanced ** (bold must open and close on the same line)");
  return out;
}

export function inlineToPlainText(content: LegalInline[]): string {
  return content
    .map((node) => (node.type === "text" ? node.text : node.spans.map((s) => s.text).join("")))
    .join("");
}

/** GitHub-style heading anchor ("7. Fees and Payment" -> "7-fees-and-payment"), unique per page. */
function headingId(text: string, used: Map<string, number>): string {
  const base =
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .trim()
      .replace(/\s/g, "-") || "section";
  const seen = used.get(base) ?? 0;
  used.set(base, seen + 1);
  return seen === 0 ? base : `${base}-${seen}`;
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|+/, "")
    .replace(/\|+$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function parseLegalMarkdown(
  source: string,
  file: string,
): { meta: LegalFrontMatter; blocks: LegalBlock[] } {
  const lines = source
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n")
    .split("\n");
  const problemAt =
    (index: number): ProblemAt =>
    (message) =>
      new LegalContentError(file, index + 1, message);

  if (lines[0] !== "---") throw problemAt(0)("the file must start with front matter ('---')");
  const end = lines.indexOf("---", 1);
  if (end === -1) throw problemAt(0)("front matter is not closed with '---'");

  const raw: Record<string, string> = Object.create(null);
  for (let i = 1; i < end; i++) {
    const match = FRONT_MATTER_LINE.exec(lines[i].trimEnd());
    if (!match) throw problemAt(i)("front matter lines must look like 'key: value'");
    checkPlaceholders(match[2], problemAt(i));
    raw[match[1]] = fillPlaceholders(unquote(match[2].trim()));
  }
  for (const field of REQUIRED_FRONT_MATTER) {
    if (!raw[field]) throw problemAt(0)(`front matter is missing '${field}'`);
  }
  for (const field of ["effective", "updated"] as const) {
    if (!ISO_DATE.test(raw[field])) {
      throw problemAt(0)(`'${field}' must be a date like 2026-12-08 (found '${raw[field]}')`);
    }
  }
  const meta: LegalFrontMatter = {
    key: raw.key,
    title: raw.title,
    version: raw.version,
    effective: raw.effective,
    updated: raw.updated,
    summary: raw.summary,
  };

  const blocks: LegalBlock[] = [];
  const usedIds = new Map<string, number>();
  let inTable = false;

  for (let i = end + 1; i < lines.length; i++) {
    const at = problemAt(i);
    const line = lines[i].trimEnd();
    if (line === "") {
      inTable = false;
      continue;
    }
    if (/^\s/.test(line)) {
      throw at("indented lines are not supported (no nested lists or indented text)");
    }
    if (line.includes("mailto:")) {
      throw at("mailto: is not allowed; write {{SUPPORT_EMAIL}} or {{PRIVACY_OFFICER_EMAIL}}");
    }
    const email = EMAIL.exec(line);
    if (email) throw at(`write a placeholder instead of the email address '${email[0]}'`);
    checkPlaceholders(line, at);
    if (HTML.test(line)) throw at("HTML is not allowed");

    if (line.startsWith("|")) {
      const cells = splitRow(line);
      const table = blocks[blocks.length - 1];
      if (inTable && table?.type === "table") {
        if (cells.length !== table.header.length) {
          throw at(`table row has ${cells.length} cells, the header has ${table.header.length}`);
        }
        table.rows.push(cells.map((cell) => parseInline(cell, at)));
        continue;
      }
      if (cells.length < 2 || cells.length > 5) {
        throw at(`tables need 2 to 5 columns (found ${cells.length})`);
      }
      const separator = (lines[i + 1] ?? "").trimEnd();
      const separatorCells = splitRow(separator);
      if (
        !separator.startsWith("|") ||
        separatorCells.length !== cells.length ||
        !separatorCells.every((cell) => SEPARATOR_CELL.test(cell))
      ) {
        throw at("a table header must be followed by a separator row like |---|---|");
      }
      blocks.push({ type: "table", header: cells.map((cell) => parseInline(cell, at)), rows: [] });
      inTable = true;
      i += 1;
      continue;
    }
    inTable = false;

    if (line.startsWith("#")) {
      const heading = HEADING.exec(line);
      if (!heading) throw at("only '## ' and '### ' headings are allowed");
      const content = parseInline(heading[2], at);
      const text = inlineToPlainText(content);
      blocks.push({
        type: "heading",
        level: heading[1].length === 2 ? 2 : 3,
        id: headingId(text, usedIds),
        text,
        content,
      });
      continue;
    }
    if (line.startsWith(">") || line.startsWith("```") || line.startsWith("![")) {
      throw at("blockquotes, code blocks and images are not allowed");
    }
    if (/^-{3,}$/.test(line) || /^\*{3,}$/.test(line)) {
      throw at("horizontal rules are not allowed");
    }
    if (/^[*+] /.test(line)) throw at("use '- ' for bullet points");

    const ordered = ORDERED_ITEM.exec(line);
    const bullet = /^-\s+(\S.*)$/.exec(line);
    if (ordered || bullet) {
      const isOrdered = Boolean(ordered);
      const item = parseInline(ordered ? ordered[2] : (bullet?.[1] ?? ""), at);
      const previous = blocks[blocks.length - 1];
      // Items of the same kind separated only by blank lines stay one list (as in Markdown).
      if (previous?.type === "list" && previous.ordered === isOrdered) previous.items.push(item);
      else {
        blocks.push({
          type: "list",
          ordered: isOrdered,
          start: ordered ? Number(ordered[1]) : 1,
          items: [item],
        });
      }
      continue;
    }

    blocks.push({ type: "paragraph", content: parseInline(line, at) });
  }

  if (!blocks.some((block) => block.type === "heading" && block.level === 2)) {
    throw problemAt(end + 1)("no '## ' sections found");
  }
  return { meta, blocks };
}

/**
 * Parses every document and checks the set against LEGAL_CATALOG: each file must be named after
 * its slug, carry the matching key, and every catalogued document must exist.
 * `sources` maps a path ending in <slug>.md to the file's text.
 */
export function buildLegalDocuments(sources: Record<string, string>): LegalDocument[] {
  const bySlug = new Map<string, LegalDocument>();
  for (const [path, source] of Object.entries(sources)) {
    const fileName = path.slice(path.lastIndexOf("/") + 1);
    const file = `src/content/legal/${fileName}`;
    const slug = fileName.replace(/\.md$/, "");
    const entry = LEGAL_CATALOG.find((candidate) => candidate.slug === slug);
    if (!entry) {
      throw new LegalContentError(
        file,
        1,
        `unknown document '${slug}' (expected one of: ${[...LEGAL_SLUGS].join(", ")})`,
      );
    }
    const { meta, blocks } = parseLegalMarkdown(source, file);
    if (meta.key !== entry.key) {
      throw new LegalContentError(file, 1, `key must be '${entry.key}' (found '${meta.key}')`);
    }
    bySlug.set(slug, { ...meta, slug, group: entry.group, blocks });
  }
  const documents: LegalDocument[] = [];
  const missing: string[] = [];
  for (const entry of LEGAL_CATALOG) {
    const document = bySlug.get(entry.slug);
    if (document) documents.push(document);
    else missing.push(`${entry.slug}.md`);
  }
  if (missing.length > 0) {
    throw new Error(`[legal content] missing from src/content/legal/: ${missing.join(", ")}`);
  }
  return documents;
}
