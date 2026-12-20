import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/cognosales-logo.png";
import { APP_LOGIN_URL, APP_PRICING_URL, APP_REGISTER_URL } from "@/lib/app-links";

// Header call-to-action buttons, shared by the desktop bar and the mobile menu.
const loginButtonClass =
  "h-9 rounded-full border border-border bg-white px-4 text-sm font-medium text-foreground/80 shadow-none transition-smooth hover:border-primary/30 hover:bg-primary/5 hover:text-primary";
const getStartedButtonClass =
  "group h-9 rounded-full bg-gradient-brand px-5 text-sm font-semibold text-brand-foreground shadow-[0_6px_18px_-6px_oklch(0.6_0.18_250/0.55)] transition-smooth hover:-translate-y-px hover:shadow-glow hover:brightness-110";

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

        <div className="hidden items-center gap-2.5 md:flex">
          <Button asChild variant="outline" className={loginButtonClass}>
            <a href={APP_LOGIN_URL}>Log in</a>
          </Button>
          <Button asChild className={getStartedButtonClass}>
            <a href={APP_REGISTER_URL}>
              Get started
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </Button>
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
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-3">
              <Button asChild variant="outline" className={cn(loginButtonClass, "h-10 w-full")}>
                <a href={APP_LOGIN_URL} onClick={() => setOpen(false)}>
                  Log in
                </a>
              </Button>
              <Button asChild className={cn(getStartedButtonClass, "h-10 w-full")}>
                <a href={APP_REGISTER_URL} onClick={() => setOpen(false)}>
                  Get started
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}