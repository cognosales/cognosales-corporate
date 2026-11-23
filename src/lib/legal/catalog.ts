/**
 * The fixed list of legal documents: key, URL slug and hub group. Titles, versions, dates and
 * summaries come from the front matter of src/content/legal/<slug>.md.
 */

export type LegalGroupId = "agreements" | "privacy" | "security";

export interface LegalCatalogEntry {
  key: string;
  slug: string;
  group: LegalGroupId;
}

/** Hub order: documents appear in this order inside their group. */
export const LEGAL_CATALOG: readonly LegalCatalogEntry[] = [
  { key: "terms", slug: "terms", group: "agreements" },
  { key: "billing", slug: "billing", group: "agreements" },
  { key: "dpa", slug: "dpa", group: "agreements" },
  { key: "aup", slug: "acceptable-use", group: "agreements" },
  { key: "ai_addendum", slug: "ai-addendum", group: "agreements" },
  { key: "privacy", slug: "privacy", group: "privacy" },
  { key: "cookies", slug: "cookies", group: "privacy" },
  { key: "subprocessors", slug: "subprocessors", group: "privacy" },
  { key: "data_deletion", slug: "data-deletion", group: "privacy" },
  { key: "data_sources", slug: "data-sources", group: "privacy" },
  { key: "security", slug: "security", group: "security" },
];

export const LEGAL_GROUPS: readonly { id: LegalGroupId; title: string }[] = [
  { id: "agreements", title: "Agreements" },
  { id: "privacy", title: "Privacy" },
  { id: "security", title: "Security" },
];

export const LEGAL_SLUGS: ReadonlySet<string> = new Set(LEGAL_CATALOG.map((entry) => entry.slug));
