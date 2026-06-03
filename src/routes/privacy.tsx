import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generatePDF, type PDFNode } from "@/lib/generate-pdf";

const PRIVACY_PDF: PDFNode[] = [
  { type: "title", text: "CognoSales Privacy Policy" },
  { type: "subtitle", text: "Effective Date: June 3, 2026  |  Last Updated: June 3, 2026" },
  { type: "heading", text: "1. Introduction" },
  { type: "body", text: 'CognoSales ("we," "us," or "our") provides a SaaS platform for automotive dealerships. This Privacy Policy explains what information we collect, how we use it, who we share it with, and your rights regarding that information.' },
  { type: "body", text: "This Policy applies to Subscribers (dealerships and business entities that hold a CognoSales account), End Users (dealership staff who access the Service), and Contacts (customers and leads whose data Subscribers manage within the Service)." },
  { type: "heading", text: "2. Information We Collect" },
  { type: "body", text: "Account and Subscriber Information. When a dealership creates an account, we collect business name, address, contact details, billing information (processed by our payment provider — we do not store raw card numbers), account credentials, and subscription details." },
  { type: "body", text: "Customer and Lead Data. Subscribers upload or generate data about their dealership customers and leads, which may include names, email addresses, phone numbers, vehicle preferences, purchase history, communication history, and CRM notes. CognoSales acts as a data processor for this data; the Subscriber is the data controller." },
  { type: "body", text: "Usage and Technical Data. We automatically collect log data (IP addresses, browser type, pages visited, timestamps), device information, session data, and error reports." },
  { type: "body", text: "Analytics and Advertising Data via Third-Party Integrations:" },
  { type: "list", items: [
    "Google Analytics 4 / Search Console: Website traffic metrics, search query performance, impressions, clicks, and conversion data.",
    "Google Ads API: Campaign, ad group, keyword, and ad performance metrics; impressions, clicks, cost, conversions, and ROAS.",
    "Meta Ads API (Facebook / Instagram): Campaign, ad set, and ad performance metrics; impressions, reach, clicks, spend, and conversion data.",
  ]},
  { type: "heading", text: "3. How We Use Information" },
  { type: "body", text: "We use collected information to:" },
  { type: "list", items: [
    "Provide, operate, and maintain the Service",
    "Process payments and manage subscriptions",
    "Send transactional communications (account alerts, billing notices)",
    "Display analytics and advertising performance data to Subscribers",
    "Improve the Service through usage analytics and error monitoring",
    "Respond to support requests",
    "Enforce our Terms of Service and comply with legal obligations",
  ]},
  { type: "body", text: "We do NOT use Customer Data or advertising API data to serve targeted advertisements to individuals, build or sell user profiles to third parties, or train AI models without explicit Subscriber consent." },
  { type: "body", text: "AI-Powered Features. Certain features (email generation, AI chatbot) send relevant content to OpenAI's API for processing under OpenAI's API terms. This data is not used to train OpenAI's general models. Subscribers may disable AI features in account settings." },
  { type: "heading", text: "4. Google API Services — Limited Use Disclosure" },
  { type: "body", text: "CognoSales' use of information received from Google APIs adheres to the Google API Services User Data Policy, including its Limited Use requirements:" },
  { type: "list", items: [
    "Google API data is used only to display analytics and performance information to the Subscriber who authorized the connection.",
    "We do not transfer Google API data to third parties except as necessary to provide the Service, with user consent, or as required by law.",
    "We do not use Google API data to serve advertisements.",
    "We do not allow humans to read Google API data unless the user has given explicit permission, it is necessary for security purposes, or it is required by law.",
  ]},
  { type: "heading", text: "5. Meta Ads API Data Use" },
  { type: "body", text: "Data retrieved from the Meta Ads API is:" },
  { type: "list", items: [
    "Used exclusively to display advertising performance insights to the Subscriber who connected the account.",
    "Not used to retarget individuals or build advertising audiences outside of the Subscriber's own campaigns.",
    "Not shared with or sold to third parties.",
    "Deleted when the Subscriber disconnects the integration or closes their account.",
  ]},
  { type: "heading", text: "6. Information Sharing and Disclosure" },
  { type: "body", text: "We do not sell your personal information. We share data only with trusted sub-processors:" },
  { type: "table", headers: ["Sub-Processor", "Purpose"], rows: [
    ["Twilio", "SMS delivery and Conversations API"],
    ["SendGrid (Twilio)", "Transactional and marketing email"],
    ["OpenAI", "AI email generation and chatbot responses"],
    ["Google LLC", "Analytics and Ads API integrations"],
    ["Meta Platforms, Inc.", "Meta Ads API integration"],
  ]},
  { type: "body", text: "All sub-processors are bound by data processing agreements. We may also disclose information where required by law or to protect the rights, property, or safety of CognoSales, our users, or the public." },
  { type: "heading", text: "7. Data Retention and Deletion" },
  { type: "body", text: "We retain Customer Data for as long as your account is active. When an account is closed:" },
  { type: "list", items: [
    "Access is revoked on the date of closure.",
    "All Customer Data is permanently deleted from active systems within 30 days.",
    "Residual data in encrypted backups is purged within 90 days.",
    "Written confirmation of deletion is available upon request.",
  ]},
  { type: "heading", text: "8. Data Security" },
  { type: "body", text: "We implement industry-standard measures including TLS/HTTPS encryption, encrypted storage for sensitive fields, access controls, and regular security reviews. No method of transmission or storage is 100% secure." },
  { type: "heading", text: "9. Your Rights" },
  { type: "body", text: "Depending on your jurisdiction, you may have the right to access, correct, delete, withdraw consent for, or port your personal information. Contact hello@cognosales.com. We will respond within 30 days." },
  { type: "body", text: "PIPEDA (Canada): Our Privacy Officer can be reached at hello@cognosales.com." },
  { type: "body", text: "CASL Compliance: All commercial electronic messages are sent on behalf of Subscribers. Subscribers are responsible for obtaining consent in accordance with CASL. CognoSales provides unsubscribe mechanisms in all marketing communications." },
  { type: "heading", text: "10. Cookies" },
  { type: "body", text: "We use cookies for authentication, user preferences, and internal usage analytics only. We do not use cookies for cross-site advertising tracking." },
  { type: "heading", text: "11. Changes to This Policy" },
  { type: "body", text: "We will notify Subscribers via email or in-app notification at least 14 days before material changes take effect." },
  { type: "heading", text: "12. Contact" },
  { type: "body", text: "For privacy-related questions, requests, or complaints, contact our Privacy Officer at hello@cognosales.com." },
  { type: "body", text: "If you are located in Canada and are not satisfied with our response, you may contact the Office of the Privacy Commissioner of Canada at https://www.priv.gc.ca." },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy - CognoSales" },
      { name: "description", content: "CognoSales privacy policy — how we collect, use, and protect your information." },
    ],
  }),
  component: PrivacyPolicy,
});

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-10">
    <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">{title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

export function PrivacyContent() {
  return (
    <>
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500">
          Effective Date: June 3, 2026 &nbsp;&middot;&nbsp; Last Updated: June 3, 2026
        </p>
      </header>

      <Section title="1. Introduction">
        <p>
          CognoSales ("we," "us," or "our") provides a SaaS platform for automotive dealerships. This Privacy Policy
          explains what information we collect, how we use it, who we share it with, and your rights regarding that
          information.
        </p>
        <p>
          This Policy applies to <strong>Subscribers</strong> (dealerships and business entities that hold a
          CognoSales account), <strong>End Users</strong> (dealership staff who access the Service), and{" "}
          <strong>Contacts</strong> (customers and leads whose data Subscribers manage within the Service).
        </p>
      </Section>

      <Section title="2. Information We Collect">
        <p>
          <strong>Account and Subscriber Information.</strong> When a dealership creates an account, we collect
          business name, address, contact details, billing information (processed by our payment provider — we do not
          store raw card numbers), account credentials, and subscription details.
        </p>
        <p>
          <strong>Customer and Lead Data.</strong> Subscribers upload or generate data about their dealership
          customers and leads, which may include names, email addresses, phone numbers, vehicle preferences, purchase
          history, communication history, and CRM notes. CognoSales acts as a <em>data processor</em> for this data;
          the Subscriber is the <em>data controller</em>.
        </p>
        <p>
          <strong>Usage and Technical Data.</strong> We automatically collect log data (IP addresses, browser type,
          pages visited, timestamps), device information, session data, and error reports.
        </p>
        <p>
          <strong>Analytics and Advertising Data via Third-Party Integrations.</strong> When Subscribers connect
          third-party platforms, we retrieve and store performance data on their behalf:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Google Analytics 4 / Search Console:</strong> Website traffic metrics, search query performance,
            impressions, clicks, and conversion data.
          </li>
          <li>
            <strong>Google Ads API:</strong> Campaign, ad group, keyword, and ad performance metrics; impressions,
            clicks, cost, conversions, and ROAS; account-level spend and budget information.
          </li>
          <li>
            <strong>Meta Ads API (Facebook / Instagram):</strong> Campaign, ad set, and ad performance metrics;
            impressions, reach, clicks, spend, and conversion data; aggregated audience demographic breakdowns.
          </li>
        </ul>
      </Section>

      <Section title="3. How We Use Information">
        <p>We use collected information to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Provide, operate, and maintain the Service</li>
          <li>Process payments and manage subscriptions</li>
          <li>Send transactional communications (account alerts, billing notices)</li>
          <li>Display analytics and advertising performance data to Subscribers</li>
          <li>Improve the Service through usage analytics and error monitoring</li>
          <li>Respond to support requests</li>
          <li>Enforce our Terms of Service and comply with legal obligations</li>
        </ul>
        <p>
          We do <strong>not</strong> use Customer Data or advertising API data to serve targeted advertisements to
          individuals, build or sell user profiles to third parties, or train AI models without explicit Subscriber
          consent.
        </p>
        <p>
          <strong>AI-Powered Features.</strong> Certain features (email generation, AI chatbot) send relevant content
          to OpenAI's API for processing under OpenAI's API terms. This data is not used to train OpenAI's general
          models. Subscribers may disable AI features in account settings.
        </p>
      </Section>

      <Section title="4. Google API Services — Limited Use Disclosure">
        <p>
          CognoSales' use of information received from Google APIs — including Google Analytics 4, Google Search
          Console, and Google Ads — adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Google API Services User Data Policy
          </a>
          , including its Limited Use requirements. Specifically:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Google API data is used only to display analytics and performance information to the Subscriber who
            authorized the connection.
          </li>
          <li>
            We do not transfer Google API data to third parties except as necessary to provide the Service, with user
            consent, or as required by law.
          </li>
          <li>We do not use Google API data to serve advertisements.</li>
          <li>
            We do not allow humans to read Google API data unless the user has given explicit permission, it is
            necessary for security purposes, or it is required by law.
          </li>
        </ul>
      </Section>

      <Section title="5. Meta Ads API Data Use">
        <p>
          CognoSales' access to Meta advertising data is governed by{" "}
          <a
            href="https://developers.facebook.com/terms/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Meta's Platform Terms
          </a>
          . Data retrieved from the Meta Ads API is:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Used exclusively to display advertising performance insights to the Subscriber who connected the account.
          </li>
          <li>Not used to retarget individuals or build advertising audiences outside of the Subscriber's own campaigns.</li>
          <li>Not shared with or sold to third parties.</li>
          <li>Deleted when the Subscriber disconnects the integration or closes their account.</li>
        </ul>
      </Section>

      <Section title="6. Information Sharing and Disclosure">
        <p>
          We do not sell your personal information. We share data only with trusted sub-processors who help us
          deliver the Service:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3 font-medium text-gray-700">Sub-Processor</th>
                <th className="text-left p-3 font-medium text-gray-700">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Twilio", "SMS delivery and Conversations API"],
                ["SendGrid (Twilio)", "Transactional and marketing email"],
                ["OpenAI", "AI email generation and chatbot responses"],
                ["Google LLC", "Analytics and Ads API integrations"],
                ["Meta Platforms, Inc.", "Meta Ads API integration"],
              ].map(([name, purpose]) => (
                <tr key={name}>
                  <td className="p-3 font-medium text-gray-800">{name}</td>
                  <td className="p-3 text-gray-600">{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          All sub-processors are bound by data processing agreements restricting their use of data to the purpose for
          which it was shared. We may also disclose information where required by law, court order, or to protect the
          rights, property, or safety of CognoSales, our users, or the public.
        </p>
      </Section>

      <Section title="7. Data Retention and Deletion">
        <p>
          We retain Customer Data and Subscriber account data for as long as your account is active and for a
          reasonable period thereafter to support billing or dispute resolution.
        </p>
        <p>
          <strong>When an account is closed:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Access to the account and all associated data is revoked on the date of closure.</li>
          <li>
            All Customer Data, advertising API data, and Subscriber data is permanently deleted from active systems
            within <strong>30 days</strong>.
          </li>
          <li>
            Residual data in encrypted backup archives is purged within <strong>90 days</strong>.
          </li>
          <li>Written confirmation of deletion is available upon request.</li>
        </ul>
        <p>
          We do not retain Customer Data after these periods except where required by applicable law (e.g., tax
          records, fraud investigation). Anonymized or aggregated usage data not linked to identifiable individuals
          may be retained indefinitely.
        </p>
      </Section>

      <Section title="8. Data Security">
        <p>
          We implement industry-standard technical and organizational measures including encryption of data in transit
          (TLS/HTTPS), encrypted storage for sensitive fields, access controls limiting data access to authorized
          personnel, and regular security reviews. No method of transmission or storage is 100% secure; we cannot
          guarantee absolute security but are committed to addressing incidents promptly.
        </p>
      </Section>

      <Section title="9. Your Rights">
        <p>Depending on your jurisdiction, you may have the right to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Access the personal information we hold about you</li>
          <li>Correct inaccurate or incomplete personal information</li>
          <li>Delete your personal information (subject to legal retention requirements)</li>
          <li>Withdraw consent for processing where consent was the legal basis</li>
          <li>Receive your data in a machine-readable format</li>
        </ul>
        <p>
          To exercise any of these rights, contact us at{" "}
          <a href="mailto:hello@cognosales.com" className="text-blue-600 hover:underline">
            hello@cognosales.com
          </a>
          . We will respond within <strong>30 days</strong>.
        </p>
        <p>
          <strong>PIPEDA (Canada):</strong> Individuals in Canada have rights under the Personal Information
          Protection and Electronic Documents Act. Our Privacy Officer can be reached at{" "}
          <a href="mailto:hello@cognosales.com" className="text-blue-600 hover:underline">
            hello@cognosales.com
          </a>
          .
        </p>
        <p>
          <strong>CASL Compliance:</strong> All commercial electronic messages sent through the Service are sent on
          behalf of Subscribers. Subscribers are responsible for obtaining and managing consent in accordance with
          CASL. CognoSales provides unsubscribe mechanisms in all marketing communications.
        </p>
      </Section>

      <Section title="10. Cookies">
        <p>
          The CognoSales platform uses cookies for authentication (maintaining your logged-in session), user
          preferences, and internal usage analytics. We do not use cookies for cross-site advertising tracking. You
          may configure your browser to reject cookies, but this may affect Service functionality.
        </p>
      </Section>

      <Section title="11. Changes to This Policy">
        <p>
          When we make material changes to this Privacy Policy, we will notify Subscribers via email or in-app
          notification at least <strong>14 days</strong> before the changes take effect.
        </p>
      </Section>

      <Section title="12. Contact">
        <p>
          For privacy-related questions, requests, or complaints, contact our Privacy Officer at{" "}
          <a href="mailto:hello@cognosales.com" className="text-blue-600 hover:underline">
            hello@cognosales.com
          </a>
          .
        </p>
        <p>
          If you are located in Canada and are not satisfied with our response, you may contact the{" "}
          <a
            href="https://www.priv.gc.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Office of the Privacy Commissioner of Canada
          </a>
          .
        </p>
      </Section>
    </>
  );
}

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-end mb-3">
          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer"
            onClick={() => generatePDF(PRIVACY_PDF, "cognosales-privacy-policy.pdf")}
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <PrivacyContent />
        </div>
      </div>
    </div>
  );
}
