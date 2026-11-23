import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/cognosales-logo.png";
import { APP_PRICING_URL, APP_REGISTER_URL } from "@/lib/app-links";

type NavItem = { to: "/" | "/about" | "/contact"; label: string } | { href: string; label: string };

const nav: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  // Plans are chosen and checkout starts in the app, so Pricing goes there.
  { href: APP_PRICING_URL, label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="CognoSales logo" className="h-9 w-9 object-contain" />
          <span className="font-display text-lg font-semibold tracking-tight">
            Cogno<span className="text-gradient">Sales</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) =>
            "href" in n ? (
              <a
                key={n.href}
                href={n.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-smooth hover:bg-secondary hover:text-foreground"
              >
                {n.label}
              </a>
            ) : (
              <Link
                key={n.to}
                to={n.to as any}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-smooth hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "rounded-md px-3 py-2 text-sm text-foreground bg-secondary" }}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a href={APP_REGISTER_URL}>
            <Button size="sm" className="bg-gradient-brand text-brand-foreground hover:opacity-90">
              Get started
            </Button>
          </a>
        </div>

        <button
          className="md:hidden rounded-md p-2 text-foreground"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border md:hidden">
          <nav className="container mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {nav.map((n) =>
              "href" in n ? (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {n.label}
                </a>
              ) : (
                <Link
                  key={n.to}
                  to={n.to as any}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                  activeProps={{ className: "rounded-md px-3 py-2 text-sm text-foreground bg-secondary" }}
                >
                  {n.label}
                </Link>
              ),
            )}
            <a href={APP_REGISTER_URL} onClick={() => setOpen(false)}>
              <Button size="sm" className="mt-2 w-full bg-gradient-brand text-brand-foreground">
                Get started
              </Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}