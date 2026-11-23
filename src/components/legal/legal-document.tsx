import { Link } from "@tanstack/react-router";
import { CircleCheck, Download, Loader2 } from "lucide-react";
import { Fragment, useState, type ReactNode } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { LEGAL_SLUGS } from "@/lib/legal/catalog";
import { SUPPORT_EMAIL } from "@/lib/legal/company";
import { legalMetaParts } from "@/lib/legal/format";
import type {
  LegalBlock,
  LegalDocument,
  LegalHeadingBlock,
  LegalInline,
  LegalSpan,
} from "@/lib/legal/markdown";
import { downloadLegalDocumentPdf } from "@/lib/legal/pdf";

const LINK_CLASS = "text-blue-600 hover:underline";
/** Documents with at least this many sections get an "On this page" list. */
const TOC_MIN_SECTIONS = 5;

const Spans = ({ spans }: { spans: LegalSpan[] }) => (
  <>
    {spans.map((span, index) =>
      span.bold ? (
        <strong key={index}>{span.text}</strong>
      ) : (
        <Fragment key={index}>{span.text}</Fragment>
      ),
    )}
  </>
);

const LegalLink = ({ href, children }: { href: string; children: ReactNode }) => {
  if (href.startsWith("https://")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
        {children}
      </a>
    );
  }
  const hashAt = href.indexOf("#");
  const path = hashAt === -1 ? href : href.slice(0, hashAt);
  const hash = hashAt === -1 ? undefined : href.slice(hashAt + 1);
  if (path === "/legal" || path === "/legal/") {
    return (
      <Link to="/legal" hash={hash} className={LINK_CLASS}>
        {children}
      </Link>
    );
  }
  const slug = path.slice("/legal/".length);
  if (LEGAL_SLUGS.has(slug)) {
    return (
      <Link to="/legal/$doc" params={{ doc: slug }} hash={hash} className={LINK_CLASS}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={LINK_CLASS}>
      {children}
    </a>
  );
};

export const LegalInlineContent = ({ content }: { content: LegalInline[] }) => (
  <>
    {content.map((node, index) =>
      node.type === "text" ? (
        node.bold ? (
          <strong key={index}>{node.text}</strong>
        ) : (
          <Fragment key={index}>{node.text}</Fragment>
        )
      ) : (
        <LegalLink key={index} href={node.href}>
          <Spans spans={node.spans} />
        </LegalLink>
      ),
    )}
  </>
);

const LegalBlockView = ({ block }: { block: LegalBlock }) => {
  switch (block.type) {
    case "heading":
      return (
        <h3 id={block.id} className="scroll-mt-24 pt-2 text-base font-semibold text-gray-900">
          <LegalInlineContent content={block.content} />
        </h3>
      );
    case "paragraph":
      return (
        <p>
          <LegalInlineContent content={block.content} />
        </p>
      );
    case "list": {
      const items = block.items.map((item, index) => (
        <li key={index}>
          <LegalInlineContent content={item} />
        </li>
      ));
      return block.ordered ? (
        <ol start={block.start} className="list-decimal pl-5 space-y-1">
          {items}
        </ol>
      ) : (
        <ul className="list-disc pl-5 space-y-1">{items}</ul>
      );
    }
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                {block.header.map((cell, index) => (
                  <th key={index} className="text-left p-3 font-medium text-gray-700">
                    <LegalInlineContent content={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, index) => (
                    <td
                      key={index}
                      className={
                        index === 0
                          ? "p-3 align-top font-medium text-gray-800"
                          : "p-3 align-top text-gray-600"
                      }
                    >
                      <LegalInlineContent content={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
};

interface LegalSection {
  heading?: LegalHeadingBlock;
  blocks: LegalBlock[];
}

function toSections(blocks: LegalBlock[]): LegalSection[] {
  const sections: LegalSection[] = [];
  for (const block of blocks) {
    if (block.type === "heading" && block.level === 2)
      sections.push({ heading: block, blocks: [] });
    else if (sections.length > 0) sections[sections.length - 1].blocks.push(block);
    else sections.push({ blocks: [block] });
  }
  return sections;
}

const DownloadPdfButton = ({ doc }: { doc: LegalDocument }) => {
  const [busy, setBusy] = useState(false);
  return (
    <Button
      variant="outline"
      size="sm"
      className="cursor-pointer"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await downloadLegalDocumentPdf(doc);
        } catch (error) {
          console.error(error);
        } finally {
          setBusy(false);
        }
      }}
    >
      {busy ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : (
        <Download className="h-4 w-4 mr-2" />
      )}
      Download PDF
    </Button>
  );
};

const DeletionStatus = ({ code }: { code: string }) => (
  <Alert
    role="status"
    className="mb-4 rounded-2xl border-blue-200 bg-blue-50 p-5 text-gray-800 [&>svg]:left-5 [&>svg]:top-5 [&>svg]:text-blue-600"
  >
    <CircleCheck className="h-4 w-4" />
    <AlertDescription className="leading-relaxed">
      <strong>Deletion request {code}: received.</strong> We deleted the connected Facebook or
      Instagram account data when we received the request. If anything else needs to be removed,
      we'll finish within 30 days. Questions: {SUPPORT_EMAIL}.
    </AlertDescription>
  </Alert>
);

export const LegalDocumentPage = ({
  doc,
  deletionCode,
}: {
  doc: LegalDocument;
  deletionCode?: string;
}) => {
  const sections = toSections(doc.blocks);
  const contents = sections.flatMap((section) => (section.heading ? [section.heading] : []));
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {deletionCode ? <DeletionStatus code={deletionCode} /> : null}
        <div className="flex justify-end mb-3">
          <DownloadPdfButton doc={doc} />
        </div>
        <article className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <header className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{doc.title}</h1>
            <p className="text-sm text-gray-500">
              {legalMetaParts(doc).join(" \u00A0\u00B7\u00A0 ")}
            </p>
          </header>

          {contents.length >= TOC_MIN_SECTIONS ? (
            <nav
              aria-label="On this page"
              className="mb-10 rounded-lg border border-gray-200 bg-gray-50 p-5"
            >
              <p className="text-sm font-semibold text-gray-900">On this page</p>
              <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                {contents.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className={LINK_CLASS}>
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {sections.map((section, index) =>
            section.heading ? (
              <section
                key={section.heading.id}
                id={section.heading.id}
                className="mb-10 scroll-mt-24"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                  <LegalInlineContent content={section.heading.content} />
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  {section.blocks.map((block, blockIndex) => (
                    <LegalBlockView key={blockIndex} block={block} />
                  ))}
                </div>
              </section>
            ) : (
              <div key={`intro-${index}`} className="mb-10 space-y-3 text-gray-700 leading-relaxed">
                {section.blocks.map((block, blockIndex) => (
                  <LegalBlockView key={blockIndex} block={block} />
                ))}
              </div>
            ),
          )}
        </article>
      </div>
    </div>
  );
};
