import { createFileRoute, notFound } from "@tanstack/react-router";
import { LegalDocumentPage } from "@/components/legal/legal-document";
import { getLegalDocumentBySlug, legalDocumentHead } from "@/lib/legal/documents";

/** Confirmation codes from the Meta data-deletion callback (shown on /legal/data-deletion). */
const DELETION_CODE = /^[A-Za-z0-9-]{4,40}$/;

/** Returns the code as text when it is valid; anything else is ignored. */
function deletionCode(raw: unknown): string | undefined {
  const code = typeof raw === "string" ? raw : Number.isSafeInteger(raw) ? String(raw) : undefined;
  return code !== undefined && DELETION_CODE.test(code) ? code : undefined;
}

export const Route = createFileRoute("/legal/$doc")({
  // The router parses number-like values, so an all-digit code arrives as a number. Keep the
  // parsed value so the URL serializes back unchanged (no redirect).
  validateSearch: (search: Record<string, unknown>): { code?: string | number } =>
    deletionCode(search.code) === undefined ? {} : { code: search.code as string | number },
  loader: ({ params }) => {
    const doc = getLegalDocumentBySlug(params.doc);
    if (!doc) throw notFound();
    return { slug: doc.slug };
  },
  head: ({ loaderData }) => {
    const doc = loaderData ? getLegalDocumentBySlug(loaderData.slug) : undefined;
    return doc ? legalDocumentHead(doc) : { meta: [{ title: "Page not found - CognoSales" }] };
  },
  component: LegalDocumentRoute,
});

function LegalDocumentRoute() {
  const { slug } = Route.useLoaderData();
  // Search params from the root route pass through unvalidated, so check the code again here.
  const { code } = Route.useSearch();
  const doc = getLegalDocumentBySlug(slug);
  if (!doc) return null;
  return (
    <LegalDocumentPage
      doc={doc}
      deletionCode={doc.key === "data_deletion" ? deletionCode(code) : undefined}
    />
  );
}
