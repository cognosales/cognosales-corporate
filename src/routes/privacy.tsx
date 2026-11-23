import { createFileRoute } from "@tanstack/react-router";
import { LegalDocumentPage } from "@/components/legal/legal-document";
import { getLegalDocumentBySlug, legalDocumentHead } from "@/lib/legal/documents";
import type { LegalDocument } from "@/lib/legal/markdown";

// Kept at /privacy (no redirect) because Google and Meta may have this URL on file.
// The canonical link points at /legal/privacy.
const doc = getLegalDocumentBySlug("privacy") as LegalDocument;

export const Route = createFileRoute("/privacy")({
  head: () => legalDocumentHead(doc),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return <LegalDocumentPage doc={doc} />;
}
