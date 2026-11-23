/**
 * Registry of the legal documents in src/content/legal/*.md, parsed once when the module loads.
 */
import { LEGAL_GROUPS, type LegalGroupId } from "./catalog";
import { BRAND_NAME, SITE_URL } from "./company";
import { buildLegalDocuments, type LegalDocument } from "./markdown";

const sources = import.meta.glob<string>("/src/content/legal/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const documents = buildLegalDocuments(sources);
const documentsBySlug = new Map(documents.map((doc) => [doc.slug, doc]));

export interface LegalDocumentGroup {
  id: LegalGroupId;
  title: string;
  documents: LegalDocument[];
}

export function listLegalDocuments(): readonly LegalDocument[] {
  return documents;
}

export function getLegalDocumentBySlug(slug: string): LegalDocument | undefined {
  return documentsBySlug.get(slug);
}

export function getLegalDocumentGroups(): LegalDocumentGroup[] {
  return LEGAL_GROUPS.map((group) => ({
    ...group,
    documents: documents.filter((doc) => doc.group === group.id),
  }));
}

export function legalDocumentUrl(slug: string): string {
  return `${SITE_URL}/legal/${slug}`;
}

/** Route head for a document page; the canonical link always points at /legal/<slug>. */
export function legalDocumentHead(doc: LegalDocument) {
  const title = `${doc.title} - ${BRAND_NAME}`;
  return {
    meta: [
      { title },
      { name: "description", content: doc.summary },
      { property: "og:title", content: title },
      { property: "og:description", content: doc.summary },
    ],
    links: [{ rel: "canonical", href: legalDocumentUrl(doc.slug) }],
  };
}
