/**
 * Builds the PDF version of a legal document from the same parsed blocks the page renders.
 * Links are written as "text (url)"; jsPDF is only loaded when someone downloads.
 */
import type { PDFNode } from "@/lib/generate-pdf";
import { SITE_URL } from "./company";
import { legalMetaParts } from "./format";
import type { LegalDocument, LegalInline } from "./markdown";

function absoluteUrl(href: string): string {
  return href.startsWith("/") ? `${SITE_URL}${href}` : href;
}

function pdfInline(content: LegalInline[]): string {
  return content
    .map((node) => {
      if (node.type === "text") return node.text;
      const label = node.spans.map((span) => span.text).join("");
      const url = absoluteUrl(node.href);
      const bareUrl = url.replace(/^https:\/\//, "");
      return label === url || label === bareUrl ? url : `${label} (${url})`;
    })
    .join("");
}

export function legalDocumentPdfNodes(doc: LegalDocument): PDFNode[] {
  const nodes: PDFNode[] = [
    { type: "title", text: doc.title },
    { type: "subtitle", text: legalMetaParts(doc).join(" · ") },
  ];
  for (const block of doc.blocks) {
    switch (block.type) {
      case "heading":
        nodes.push({
          type: block.level === 2 ? "heading" : "subheading",
          text: pdfInline(block.content),
        });
        break;
      case "paragraph":
        nodes.push({ type: "body", text: pdfInline(block.content) });
        break;
      case "list":
        nodes.push({
          type: "list",
          ordered: block.ordered,
          start: block.start,
          items: block.items.map(pdfInline),
        });
        break;
      case "table":
        nodes.push({
          type: "table",
          headers: block.header.map(pdfInline),
          rows: block.rows.map((row) => row.map(pdfInline)),
        });
        break;
    }
  }
  return nodes;
}

export function legalPdfFileName(doc: LegalDocument): string {
  const name = doc.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `cognosales-${name}-v${doc.version}.pdf`;
}

export async function downloadLegalDocumentPdf(doc: LegalDocument): Promise<void> {
  const { generatePDF } = await import("@/lib/generate-pdf");
  generatePDF(legalDocumentPdfNodes(doc), legalPdfFileName(doc));
}
