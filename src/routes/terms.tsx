import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generatePDF, type PDFNode } from "@/lib/generate-pdf";

const TERMS_PDF: PDFNode[] = [
  { type: "title", text: "CognoSales Terms of Service" },
  { type: "subtitle", text: "Effective Date: June 3, 2026  |  Last Updated: June 3, 2026" },
  { type: "heading", text: "1. Agreement to Terms" },
  { type: "body", text: 'By creating an account, accessing, or using the CognoSales platform ("Service"), you ("Customer," "Subscriber," or "you") agree to be bound by these Terms of Service ("Terms"). If you are accepting on behalf of a company or other legal entity, you represent that you have the authority to bind that entity to these Terms.' },
  { type: "body", text: "If you do not agree to these Terms, do not use the Service." },
  { type: "heading", text: "2. Description of Service" },
  { type: "body", text: "CognoSales is a SaaS platform designed for automotive dealerships. The Service includes, but is not limited to:" },
  { type: "list", items: [
    "Customer relationship management (CRM) and lead management",
    "Email marketing and campaign tools",
    "SMS marketing (powered by Twilio)",
    "AI-powered chatbot and customer engagement tools",
    "Multi-channel conversation inbox",
    "Vehicle inventory management",
    "Analytics, reporting, and advertising performance dashboards (Google Analytics 4, Google Search Console, Google Ads, and Meta Ads)",
  ]},
  { type: "body", text: "Features may be added, modified, or removed at any time. We will make reasonable efforts to notify Subscribers of material changes." },
  { type: "heading", text: "3. Account Registration and Eligibility" },
  { type: "body", text: "Eligibility. You must be at least 18 years of age and legally capable of entering into a binding contract to use the Service." },
  { type: "body", text: "Account Accuracy. You agree to provide accurate, current, and complete information during registration and to keep this information up to date." },
  { type: "body", text: "Account Security. You are responsible for maintaining the confidentiality of your login credentials. You agree to notify us immediately at hello@cognosales.com if you suspect unauthorized access to your account." },
  { type: "heading", text: "4. Subscription and Payment" },
  { type: "body", text: "The Service is offered on a subscription basis. You authorize CognoSales to charge your payment method on a recurring basis for the applicable subscription fee." },
  { type: "body", text: "Prices do not include applicable taxes. You are responsible for any sales, use, GST, HST, or other taxes imposed on your subscription." },
  { type: "body", text: "If payment fails, we may suspend or terminate access to the Service after reasonable notice. All subscription fees are non-refundable except as required by applicable law." },
  { type: "heading", text: "5. Acceptable Use" },
  { type: "body", text: "You agree not to use the Service to:" },
  { type: "list", items: [
    "Violate any applicable law, including Canada's Anti-Spam Legislation (CASL) and applicable U.S. CAN-SPAM and TCPA requirements",
    "Send unsolicited communications to individuals who have not provided express or implied consent",
    "Infringe any third party's intellectual property or privacy rights",
    "Introduce malware, viruses, or other harmful code",
    "Attempt to gain unauthorized access to the Service or its infrastructure",
    "Resell or sublicense the Service without written authorization",
    "Engage in deceptive, fraudulent, or misleading business practices",
  ]},
  { type: "heading", text: "6. Customer Data" },
  { type: "body", text: "Ownership. You retain all ownership rights to the data you upload, import, or generate through the Service (\"Customer Data\"). We do not claim any ownership of your Customer Data." },
  { type: "body", text: "License to Operate. By using the Service, you grant CognoSales a limited, non-exclusive, royalty-free license to process and store your Customer Data solely as necessary to provide and improve the Service." },
  { type: "body", text: "Data Deletion Upon Account Termination. Your Customer Data will be permanently deleted from our active systems within 30 days of account closure. Residual copies in encrypted backups will be purged within 90 days." },
  { type: "heading", text: "7. Third-Party Integrations" },
  { type: "body", text: "The Service integrates with third-party platforms and APIs, including Google Ads API, Google Analytics 4, Google Search Console, Meta Ads API, Twilio, SendGrid, and OpenAI. Your use of these integrations is also subject to each provider's terms of service and privacy policies. CognoSales is not responsible for the conduct or data practices of these third parties." },
  { type: "heading", text: "8. Disclaimers" },
  { type: "body", text: 'THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE." TO THE FULLEST EXTENT PERMITTED BY LAW, COGNOSALES DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.' },
  { type: "heading", text: "9. Limitation of Liability" },
  { type: "body", text: "TO THE FULLEST EXTENT PERMITTED BY LAW, COGNOSALES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, DATA, OR GOODWILL. OUR TOTAL CUMULATIVE LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID TO COGNOSALES IN THE THREE (3) MONTHS PRECEDING THE CLAIM." },
  { type: "heading", text: "10. Term and Termination" },
  { type: "body", text: "Termination by You. You may cancel your subscription at any time through your account settings. Cancellation takes effect at the end of the current billing period." },
  { type: "body", text: "Termination by CognoSales. We may suspend or terminate your account immediately if you breach these Terms, fail to pay fees, or engage in conduct that harms the Service or other users." },
  { type: "body", text: "Effect of Termination. Upon termination, your right to access the Service ceases immediately. Customer Data deletion proceeds as described in Section 6." },
  { type: "heading", text: "11. Changes to Terms" },
  { type: "body", text: "We reserve the right to modify these Terms at any time. We will provide at least 14 days' notice of material changes via email or in-app notification. Continued use of the Service after the effective date constitutes acceptance of the revised Terms." },
  { type: "heading", text: "12. Governing Law" },
  { type: "body", text: "These Terms are governed by the laws of the Province of Ontario, Canada. Any disputes shall be resolved exclusively in the courts located in Ontario, Canada." },
  { type: "heading", text: "13. Contact" },
  { type: "body", text: "For questions about these Terms, contact us at legal@cognosales.com." },
];

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service - CognoSales" },
      { name: "description", content: "CognoSales terms of service — your rights and responsibilities when using the platform." },
    ],
  }),
  component: TermsOfService,
});

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-10">
    <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">{title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

export function TermsContent() {
  return (
    <>
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-500">
          Effective Date: June 3, 2026 &nbsp;&middot;&nbsp; Last Updated: June 3, 2026
        </p>
      </header>

      <Section title="1. Agreement to Terms">
        <p>
          By creating an account, accessing, or using the CognoSales platform ("Service"), you ("Customer,"
          "Subscriber," or "you") agree to be bound by these Terms of Service ("Terms"). If you are accepting on
          behalf of a company or other legal entity, you represent that you have the authority to bind that entity to
          these Terms.
        </p>
        <p>If you do not agree to these Terms, do not use the Service.</p>
      </Section>

      <Section title="2. Description of Service">
        <p>
          CognoSales is a software-as-a-service (SaaS) platform designed for automotive dealerships. The Service
          includes, but is not limited to:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Customer relationship management (CRM) and lead management</li>
          <li>Email marketing and campaign tools</li>
          <li>SMS marketing (powered by Twilio)</li>
          <li>AI-powered chatbot and customer engagement tools</li>
          <li>Multi-channel conversation inbox</li>
          <li>Vehicle inventory management</li>
          <li>
            Analytics, reporting, and advertising performance dashboards (including integrations with Google Analytics
            4, Google Search Console, Google Ads, and Meta Ads)
          </li>
        </ul>
        <p>
          Features may be added, modified, or removed at any time. We will make reasonable efforts to notify
          Subscribers of material changes.
        </p>
      </Section>

      <Section title="3. Account Registration and Eligibility">
        <p>
          <strong>Eligibility.</strong> You must be at least 18 years of age and legally capable of entering into a
          binding contract to use the Service.
        </p>
        <p>
          <strong>Account Accuracy.</strong> You agree to provide accurate, current, and complete information during
          registration and to keep this information up to date.
        </p>
        <p>
          <strong>Account Security.</strong> You are responsible for maintaining the confidentiality of your login
          credentials. You agree to notify us immediately at{" "}
          <a href="mailto:hello@cognosales.com" className="text-blue-600 hover:underline">
            hello@cognosales.com
          </a>{" "}
          if you suspect unauthorized access to your account.
        </p>
      </Section>

      <Section title="4. Subscription and Payment">
        <p>
          The Service is offered on a subscription basis. You authorize CognoSales to charge your payment method on a
          recurring basis for the applicable subscription fee.
        </p>
        <p>
          Prices do not include applicable taxes. You are responsible for any sales, use, GST, HST, or other taxes
          imposed on your subscription.
        </p>
        <p>
          If payment fails, we may suspend or terminate access to the Service after reasonable notice. All
          subscription fees are non-refundable except as required by applicable law.
        </p>
      </Section>

      <Section title="5. Acceptable Use">
        <p>You agree not to use the Service to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Violate any applicable law, including Canada's Anti-Spam Legislation (CASL) and applicable U.S. CAN-SPAM
            and TCPA requirements
          </li>
          <li>
            Send unsolicited communications to individuals who have not provided express or implied consent
          </li>
          <li>Infringe any third party's intellectual property or privacy rights</li>
          <li>Introduce malware, viruses, or other harmful code</li>
          <li>Attempt to gain unauthorized access to the Service or its infrastructure</li>
          <li>Resell or sublicense the Service without written authorization</li>
          <li>Engage in deceptive, fraudulent, or misleading business practices</li>
        </ul>
      </Section>

      <Section title="6. Customer Data">
        <p>
          <strong>Ownership.</strong> You retain all ownership rights to the data you upload, import, or generate
          through the Service ("Customer Data"). We do not claim any ownership of your Customer Data.
        </p>
        <p>
          <strong>License to Operate.</strong> By using the Service, you grant CognoSales a limited, non-exclusive,
          royalty-free license to process and store your Customer Data solely as necessary to provide and improve the
          Service.
        </p>
        <p>
          <strong>Data Deletion Upon Account Termination.</strong> When your account is closed or terminated —
          whether initiated by you or by CognoSales — your Customer Data will be permanently deleted from our active
          systems within <strong>30 days</strong> of account closure. Residual copies in encrypted backups will be
          purged within <strong>90 days</strong>. We do not retain your Customer Data after this period except as
          required by applicable law.
        </p>
      </Section>

      <Section title="7. Third-Party Integrations">
        <p>
          The Service integrates with third-party platforms and APIs, including Google Ads API, Google Analytics 4,
          Google Search Console, Meta Ads API, Twilio, SendGrid, and OpenAI. Your use of these integrations is also
          subject to each provider's terms of service and privacy policies. CognoSales is not responsible for the
          conduct or data practices of these third parties.
        </p>
      </Section>

      <Section title="8. Disclaimers">
        <p className="uppercase text-sm">
          The Service is provided "as is" and "as available." To the fullest extent permitted by law, CognoSales
          disclaims all warranties, express or implied, including warranties of merchantability, fitness for a
          particular purpose, and non-infringement. We do not warrant that the Service will be uninterrupted,
          error-free, or free of harmful components.
        </p>
      </Section>

      <Section title="9. Limitation of Liability">
        <p className="uppercase text-sm">
          To the fullest extent permitted by law, CognoSales shall not be liable for any indirect, incidental,
          special, consequential, or punitive damages, or any loss of profits, revenue, data, or goodwill. Our total
          cumulative liability shall not exceed the amount you paid to CognoSales in the three (3) months preceding
          the claim.
        </p>
      </Section>

      <Section title="10. Term and Termination">
        <p>
          <strong>Termination by You.</strong> You may cancel your subscription at any time through your account
          settings. Cancellation takes effect at the end of the current billing period.
        </p>
        <p>
          <strong>Termination by CognoSales.</strong> We may suspend or terminate your account immediately if you
          breach these Terms, fail to pay fees, or engage in conduct that harms the Service or other users.
        </p>
        <p>
          <strong>Effect of Termination.</strong> Upon termination, your right to access the Service ceases
          immediately. Customer Data deletion proceeds as described in Section 6.
        </p>
      </Section>

      <Section title="11. Changes to Terms">
        <p>
          We reserve the right to modify these Terms at any time. We will provide at least <strong>14 days'
          notice</strong> of material changes via email or in-app notification. Continued use of the Service after
          the effective date of changes constitutes acceptance of the revised Terms.
        </p>
      </Section>

      <Section title="12. Governing Law">
        <p>
          These Terms are governed by the laws of the Province of Ontario, Canada. Any disputes shall be resolved
          exclusively in the courts located in Ontario, Canada.
        </p>
      </Section>

      <Section title="13. Contact">
        <p>
          For questions about these Terms, contact us at{" "}
          <a href="mailto:legal@cognosales.com" className="text-blue-600 hover:underline">
            legal@cognosales.com
          </a>
          .
        </p>
      </Section>
    </>
  );
}

function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-end mb-3">
          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer"
            onClick={() => generatePDF(TERMS_PDF, "cognosales-terms-of-service.pdf")}
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <TermsContent />
        </div>
      </div>
    </div>
  );
}
