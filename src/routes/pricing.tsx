import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles, Check, Users, Mail, Headphones, MessagesSquare, Bot, Database,
  BarChart3, Plug, Package, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_REGISTER_URL } from "@/lib/app-links";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing - CognoSales" },
      { name: "description", content: "Simple per-seat pricing for dealerships from $50 CAD per seat per month. Every seat includes CRM records, emails, call minutes, conversations and AI credits." },
      { property: "og:title", content: "CognoSales Pricing" },
      { property: "og:description", content: "From $50 CAD per seat per month. Every module included, with generous allowances on every seat." },
    ],
  }),
  component: PricingPage,
});

const ANNUAL_PRICE = 50;
const MONTHLY_PRICE = 55;

const MAX_SEATS = 1000;
/** One past the max represents the "1000+" enterprise tier. */
const ENTERPRISE_VALUE = MAX_SEATS + 1;

const allowances = [
  { id: "crm", icon: Database, label: "CRM records", perSeat: 10000, period: "" },
  { id: "email", icon: Mail, label: "Emails", perSeat: 2000, period: "per month" },
  { id: "calls", icon: Headphones, label: "Call minutes", perSeat: 500, period: "per month" },
  { id: "chatbot", icon: Bot, label: "Chatbot conversations", perSeat: 500, period: "per month" },
  { id: "conversations", icon: MessagesSquare, label: "Conversations", perSeat: 500, period: "excluding chatbot" },
  { id: "ai", icon: Sparkles, label: "AI credits", perSeat: 5, period: "per month", money: true },
];

const modules = [
  { icon: Users, name: "CRM & Lead Management" },
  { icon: Mail, name: "Email Marketing & Campaigns" },
  { icon: Headphones, name: "Calls & Dialer" },
  { icon: Bot, name: "AI & Live Chatbot" },
  { icon: MessagesSquare, name: "Conversations (Unified Inbox)" },
  { icon: BarChart3, name: "Analytics & Reporting" },
  { icon: Package, name: "Vehicle Inventory Management" },
  { icon: Plug, name: "Integrations Marketplace" },
];

function money(value: number, isMoney?: boolean) {
  return isMoney ? `$${value.toLocaleString()}` : value.toLocaleString();
}

function PricingPage() {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");
  const [seatValue, setSeatValue] = useState(1);
  const [draft, setDraft] = useState<string | null>(null);

  const isEnterprise = seatValue > MAX_SEATS;
  const seats = isEnterprise ? null : seatValue;
  const perSeat = billing === "annual" ? ANNUAL_PRICE : MONTHLY_PRICE;
  const monthly = seats === null ? null : seats * perSeat;

  function commitDraft(raw: string) {
    // strip separators, drop any decimal part, then keep digits only
    const digits = raw.replace(/[,\s]/g, "").split(".")[0].replace(/[^0-9]/g, "");
    setDraft(null);
    if (digits === "") return;
    const n = Number(digits);
    setSeatValue(n > MAX_SEATS ? ENTERPRISE_VALUE : Math.max(n, 1));
  }

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero-dark">
        <div className="container mx-auto max-w-5xl px-4 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
            <Zap className="h-3.5 w-3.5" /> Simple, transparent pricing
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            ${ANNUAL_PRICE} CAD per seat. <br />
            <span className="text-gradient">Everything included.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">
            Built for dealerships. One price per seat, every module unlocked, and allowances that pool across your whole store.
          </p>
        </div>
      </section>

      {/* ── SECTION 1: build your plan ───────────────────────────── */}
      <section className="container mx-auto max-w-4xl px-4 py-16 md:py-20">
        <div className="rounded-3xl bg-gradient-card p-6 shadow-elegant md:p-10">
          {/* Seat-sizing headline */}
          <div className="text-center">
            <h2 className="font-display text-xl font-semibold md:text-2xl">
              Pay only for the seats you need
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Scale your plan to match your team - nothing sits unused.
            </p>
          </div>

          {/* Billing toggle */}
          <div className="mt-8 flex justify-center">
            <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-border bg-card/60 p-1">
              <button
                type="button"
                aria-pressed={billing === "annual"}
                onClick={() => setBilling("annual")}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-smooth ${
                  billing === "annual"
                    ? "bg-gradient-brand text-brand-foreground shadow-glow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Yearly
                <span className={billing === "annual" ? "ml-2 text-xs opacity-90" : "ml-2 text-xs text-primary"}>
                  Save ${(MONTHLY_PRICE - ANNUAL_PRICE) * 12}/seat
                </span>
              </button>
              <button
                type="button"
                aria-pressed={billing === "monthly"}
                onClick={() => setBilling("monthly")}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-smooth ${
                  billing === "monthly"
                    ? "bg-gradient-brand text-brand-foreground shadow-glow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Seat picker */}
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-medium text-muted-foreground">How many seats?</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  aria-label="Seat count"
                  value={draft ?? (isEnterprise ? "1000+" : String(seatValue))}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={(e) => commitDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      commitDraft((e.target as HTMLInputElement).value);
                      (e.target as HTMLInputElement).blur();
                    }
                  }}
                  className="w-24 rounded-lg border border-border bg-background px-3 py-1.5 text-right font-display text-xl font-bold tabular-nums outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
                <span className="text-sm text-muted-foreground">
                  {!isEnterprise && seatValue === 1 ? "seat" : "seats"}
                </span>
              </div>
            </div>

            <Slider
              className="mt-4"
              aria-label="Number of seats"
              value={[seatValue]}
              onValueChange={([next]) => {
                setDraft(null);
                setSeatValue(next);
              }}
              min={1}
              max={ENTERPRISE_VALUE}
              step={1}
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>1</span>
              <span>250</span>
              <span>500</span>
              <span>750</span>
              <span>1000+</span>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Drag for a rough number, type an exact one, or nudge the slider with your arrow keys.
            </p>
          </div>

          {/* Price */}
          <div className="mt-10 rounded-2xl border border-border bg-card/40 p-6 text-center md:p-8">
            {isEnterprise ? (
              <>
                <div className="font-display text-4xl font-bold md:text-5xl">Custom pricing</div>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                  Teams above 1,000 seats get volume rates, tailored allowances and a dedicated success manager.
                </p>
              </>
            ) : (
              <>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="font-display text-5xl font-bold md:text-6xl">${monthly?.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground">CAD/month</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {seats?.toLocaleString()} {seats === 1 ? "seat" : "seats"} &times; ${perSeat}/month
                  {billing === "annual"
                    ? ` - billed yearly at $${((monthly ?? 0) * 12).toLocaleString()} CAD`
                    : " - billed monthly"}
                </p>
                {billing === "monthly" && (
                  <p className="mt-1 text-sm font-medium text-primary">
                    Switch to yearly and save ${(((MONTHLY_PRICE - ANNUAL_PRICE) * 12) * (seats ?? 0)).toLocaleString()} CAD a year
                  </p>
                )}
              </>
            )}

            {isEnterprise ? (
              <Link to="/contact" className="mx-auto mt-6 block max-w-xs">
                <Button
                  size="lg"
                  className="w-full bg-gradient-brand text-brand-foreground shadow-glow hover:opacity-90"
                >
                  <Zap className="h-4 w-4" /> Talk to sales
                </Button>
              </Link>
            ) : (
              <a href={APP_REGISTER_URL} className="mx-auto mt-6 block max-w-xs">
                <Button
                  size="lg"
                  className="w-full bg-gradient-brand text-brand-foreground shadow-glow hover:opacity-90"
                >
                  <Zap className="h-4 w-4" /> Get Started
                </Button>
              </a>
            )}
          </div>

          {/* Allowances */}
          <div className="mt-10 border-t border-border pt-8">
            <h2 className="text-center font-display text-lg font-semibold">
              {isEnterprise ? "Your allowances" : seats === 1 ? "What you get" : `What ${seats?.toLocaleString()} seats get you`}
            </h2>
            <p className="mt-1 text-center text-sm text-muted-foreground">
              Allowances pool across your team.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {allowances.map((a) => (
                <div key={a.id} className="rounded-xl border border-border bg-card/40 p-4 text-center">
                  <span className="mx-auto grid h-10 w-10 place-items-center rounded-lg bg-gradient-brand text-brand-foreground">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <div className="mt-3 font-display text-2xl font-bold">
                    {isEnterprise ? "Custom" : money(a.perSeat * (seats ?? 0), a.money)}
                  </div>
                  <div className="text-sm font-medium">{a.label}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {a.period}
                    {!isEnterprise && (seats ?? 0) > 1 && (
                      <>
                        {a.period ? " · " : ""}
                        {money(a.perSeat, a.money)} per seat
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Need more than your plan includes? Top-ups are available at any time - you are never hard-stopped mid-campaign.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: what's included ───────────────────────────── */}
      <section className="container mx-auto max-w-4xl px-4 pb-20">
        <div className="rounded-3xl bg-gradient-card p-6 shadow-elegant md:p-10">
          <div className="text-center">
            <h2 className="font-display text-2xl font-semibold">Every module, every plan</h2>
            <p className="mt-1 text-sm text-muted-foreground">No tiers, no feature gates - every seat gets all of it.</p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {modules.map((m) => (
              <li key={m.name} className="flex items-center gap-3 rounded-xl border border-border bg-card/40 p-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                  <m.icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium">{m.name}</span>
                <Check className="ml-auto h-4 w-4 shrink-0 text-primary" />
              </li>
            ))}
          </ul>

          <a href={APP_REGISTER_URL} className="mx-auto mt-8 block max-w-xs">
            <Button size="lg" className="w-full bg-gradient-brand text-brand-foreground shadow-glow hover:opacity-90">
              <Zap className="h-4 w-4" /> Get Started
            </Button>
          </a>
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Need something custom or enterprise volume?{" "}
          <Link to="/contact" className="font-medium text-primary underline-offset-4 hover:underline">
            Talk to sales
          </Link>
          .
        </p>
      </section>
    </>
  );
}
