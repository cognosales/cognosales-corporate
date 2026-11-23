import { createFileRoute } from "@tanstack/react-router";
import { LegalDocumentPage } from "@/components/legal/legal-document";
import { getLegalDocumentBySlug, legalDocumentHead } from "@/lib/legal/documents";
import type { LegalDocument } from "@/lib/legal/markdown";

// Kept at /terms (no redirect) because Google and Meta may have this URL on file.
// The canonical link points at /legal/terms.
const doc = getLegalDocumentBySlug("terms") as LegalDocument;

export const Route = createFileRoute("/terms")({
  head: () => legalDocumentHead(doc),
  component: TermsOfService,
});

function TermsOfService() {
  return <LegalDocumentPage doc={doc} />;
}
