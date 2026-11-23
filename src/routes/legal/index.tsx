import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Lock, ShieldCheck } from "lucide-react";
import type { LegalGroupId } from "@/lib/legal/catalog";
import {
  LEGAL_NAME,
  MAILING_ADDRESS,
  PRIVACY_OFFICER,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/lib/legal/company";
import { getLegalDocumentGroups } from "@/lib/legal/documents";
import { formatLegalDate } from "@/lib/legal/format";

const DESCRIPTION =
  "The agreements and policies for CognoSales: terms, billing, data processing, privacy, cookies, subprocessors and security.";

export const Route = createFileRoute("/legal/")({
  head: () => ({
    meta: [
      { title: "Legal - CognoSales" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Legal - CognoSales" },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/legal` }],
  }),
  component: LegalHubPage,
});

const GROUP_ICONS: Record<LegalGroupId, typeof FileText> = {
  agreements: FileText,
  privacy: Lock,
  security: ShieldCheck,
};

const companyDetails = [
  { label: "Legal name", lines: [LEGAL_NAME] },
  { label: "Mailing address", lines: [MAILING_ADDRESS] },
  { label: "Support and privacy requests", lines: [SUPPORT_EMAIL] },
  {
    label: "Privacy Officer",
    lines: [
      `${PRIVACY_OFFICER.name}, ${PRIVACY_OFFICER.title}`,
      PRIVACY_OFFICER.email,
      PRIVACY_OFFICER.mailingAddress,
    ],
  },
];

function LegalHubPage() {
  const groups = getLegalDocumentGroups();
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero-dark">
        <div className="container mx-auto max-w-5xl px-4 py-20 text-center md:py-28">
          <h1 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Legal
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">
            The agreements and policies that apply to CognoSales and this website. Each document
            shows its version, the date it takes effect and when it was last updated.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-16 pb-24 md:pt-20">
        <div className="space-y-14">
          {groups.map((group) => {
            const Icon = GROUP_ICONS[group.id];
            return (
              <div key={group.id}>
                <h2 className="font-display text-2xl font-bold md:text-3xl">{group.title}</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.documents.map((doc) => (
                    <Link
                      key={doc.slug}
                      to="/legal/$doc"
                      params={{ doc: doc.slug }}
                      className="flex flex-col rounded-2xl bg-gradient-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-brand shadow-glow">
                        <Icon className="h-5 w-5 text-brand-foreground" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold">{doc.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-muted-foreground">{doc.summary}</p>
                      <p className="mt-4 text-xs text-muted-foreground">
                        Version {doc.version} · Effective {formatLegalDate(doc.effective)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="rounded-2xl bg-gradient-card p-6 shadow-card md:p-8">
            <h2 className="font-display text-2xl font-semibold">Company information</h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              {companyDetails.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </dt>
                  {item.lines.map((line) => (
                    <dd key={line} className="mt-1 font-medium">
                      {line}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted-foreground">
              Our legal documents are in English. French versions will be published before we offer
              CognoSales in Quebec.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
