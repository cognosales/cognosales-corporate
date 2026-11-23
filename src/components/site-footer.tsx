import { Link } from "@tanstack/react-router";
import logo from "@/assets/cognosales-logo.png";
import { LEGAL_NAME, MAILING_ADDRESS, SUPPORT_EMAIL } from "@/lib/legal/company";

const legalLinks = [
  { doc: "terms", label: "Terms of Service" },
  { doc: "privacy", label: "Privacy Policy" },
  { doc: "acceptable-use", label: "Acceptable Use" },
  { doc: "dpa", label: "Data Processing Agreement" },
  { doc: "ai-addendum", label: "AI Addendum" },
  { doc: "subprocessors", label: "Subprocessors" },
  { doc: "cookies", label: "Cookie Policy" },
  { doc: "security", label: "Security" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="CognoSales logo" className="h-8 w-8 object-contain" />
              <span className="font-display text-base font-semibold">
                Cogno<span className="text-gradient">Sales</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              The AI-native platform for car dealerships. Talk to your data, act on the answers, sell more units.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Product</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>CRM</li>
              <li>Inventory</li>
              <li>Analytics</li>
              <li>Chatbot</li>
              <li>Email & Calls</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/pricing" className="hover:text-foreground">Pricing</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Legal</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {legalLinks.map((item) => (
                <li key={item.doc}>
                  <Link
                    to="/legal/$doc"
                    params={{ doc: item.doc }}
                    className="hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/legal" className="hover:text-foreground">
                  All legal documents
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {LEGAL_NAME} · {MAILING_ADDRESS} · {SUPPORT_EMAIL}
        </div>
      </div>
    </footer>
  );
}