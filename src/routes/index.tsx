import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  Database,
  BarChart3,
  Bot,
  Boxes,
  MessagesSquare,
  Mail,
  ArrowRight,
  Check,
  Zap,
  Layers,
  DollarSign,
  Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CognoSales - Talk to your data. Sell more vehicles." },
      { name: "description", content: "AI-native CRM, analytics, inventory, chatbot and marketing built for car dealerships. Ask your data anything - get answers, not dashboards." },
      { property: "og:title", content: "CognoSales - Talk to your data. Sell more vehicles." },
      { property: "og:description", content: "AI at the center. CRM, analytics, inventory, chatbot and marketing - one dealership platform, one price per seat." },
    ],
  }),
  component: Index,
});

const tools = [
  { icon: Database, title: "AI CRM", body: "Ask 'show me every up from Google Ads last month' or 'which salesperson closes trade-ins fastest?' - get answers, not exports." },
  { icon: BarChart3, title: "Cross-Data Analytics", body: "Unify your DMS, CRM, inventory feed, GA4, marketplace listings and ad accounts - and let them finally talk to each other." },
  { icon: Boxes, title: "Smart Inventory", body: "'Which units passed 90 days on the lot?' 'What trims move fastest in spring?' Your inventory finally answers back." },
  { icon: Bot, title: "AI Chatbot", body: "Shoppers chat straight with your live inventory: 'Any AWD SUVs under $30,000?' Answered at midnight, with the listing link." },
  { icon: MessagesSquare, title: "Unified Conversations", body: "Facebook, Instagram, WhatsApp, SMS, email, chatbot - every shopper conversation in one inbox, with the full deal history attached." },
  { icon: Mail, title: "AI Email Marketing", body: "Service reminders, trade-in offers and model-launch campaigns, on-brand and out the door in minutes." },
];

const problems = [
  { q: "Which channels bring buyers, not just clicks?", a: "AI ranks every source - Google, marketplaces, Meta, organic - by lead quality, close rate and cost per sold unit." },
  { q: "I have $10,000 for ads this month. Where does it go?", a: "An AI-recommended split across Google, marketplaces and social, weighted by what actually closed deals." },
  { q: "Which models are moving fastest this season?", a: "AI surfaces seasonal demand from years of your own sales and inventory history." },
  { q: "Which units have sat over 90 days?", a: "Instant list - plus AI suggestions to move each one: reprice, re-photograph or push to another channel." },
];

const usps = [
  { icon: Brain, title: "AI at the center", body: "Every tool feeds one intelligent core. Your store's data doesn't just sit - it talks." },
  { icon: Layers, title: "Cross-data conversations", body: "Sales, marketing, inventory and service data answer questions together, in one place." },
  { icon: DollarSign, title: "One simple price", body: "$50 per seat with every module included. One bill instead of six dealer vendor invoices." },
  { icon: Zap, title: "One smooth ecosystem", body: "No tab-hopping between your DMS, CRM and listing tools. Built as one platform from day one." },
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero-dark">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `url(${heroImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.18 0.04 265 / 0.55) 0%, oklch(0.18 0.04 265 / 0.75) 70%, oklch(0.18 0.04 265) 100%)",
          }}
          aria-hidden
        />
        <div className="relative container mx-auto max-w-6xl px-4 pt-20 pb-24 text-center md:pt-28 md:pb-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-white" />
            AI-native platform for car dealerships
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] text-white md:text-7xl">
            Stop storing data. <br />
            <span className="text-gradient">Start talking to it.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-white/75 md:text-lg">
            CognoSales unifies your CRM, analytics, inventory management, chatbot, conversations and
            email marketing into one AI-powered platform - built for dealerships that want to move units
            faster and know exactly which ad brought the buyer through the door.
          </p>

          {/* Demo prompt card */}
          <div className="mx-auto mt-14 max-w-3xl">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-1 shadow-elegant backdrop-blur animate-pulse-glow">
              <div className="rounded-xl bg-[oklch(0.18_0.04_265)] p-5 text-left">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-destructive/70" />
                  <span className="h-2 w-2 rounded-full bg-primary/70" />
                  <span className="h-2 w-2 rounded-full bg-accent/70" />
                  <span className="ml-2 text-white/60">CognoSales · Ask your data</span>
                </div>
                <div className="mt-4 font-mono text-sm md:text-base">
                  <span className="text-white/50">›</span>{" "}
                  <span className="text-white">Which channels sold us the most units last month?</span>
                </div>
                <div className="mt-3 rounded-lg bg-white/5 p-3 text-sm text-white/75">
                  <span className="text-[oklch(0.78_0.16_220)]">CognoAI:</span> Google Ads closed <b className="text-white">42%</b> of your sold
                  units at <b className="text-white">$38 per lead</b>. Marketplace listings brought the highest lead quality (8.6/10)
                  and the shortest time to close. Suggested next-month split: Google 55%, marketplaces 30%, Meta 15%.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">Why CognoSales</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            Built to <span className="text-gradient">grow sales.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Built for franchise and independent dealerships - so your team makes faster calls on ads, pricing and aging inventory.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {usps.map((u) => (
            <div key={u.title} className="rounded-2xl bg-gradient-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-brand">
                <u.icon className="h-5 w-5 text-brand-foreground" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{u.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{u.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TOOLS */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">Platform</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            Six tools. <span className="text-gradient">One brain.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every module is included with every seat - all sharing the same dealership data and the same AI.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <div
              key={t.title}
              className="group relative overflow-hidden rounded-2xl bg-gradient-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand shadow-glow">
                <t.icon className="h-6 w-6 text-brand-foreground" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ASK ANYTHING */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="rounded-3xl bg-gradient-card p-8 shadow-elegant md:p-14">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Ask anything. <span className="text-gradient">Get answers.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Your sales manager already asks these every Monday morning. CognoSales just answers them - instantly.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {problems.map((p) => (
              <div key={p.q} className="rounded-xl border border-border bg-card/60 p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-brand text-xs font-bold text-brand-foreground">?</span>
                  <p className="font-medium">{p.q}</p>
                </div>
                <p className="mt-3 pl-9 text-sm text-muted-foreground">{p.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY DIFFERENT */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-primary">Why CognoSales</span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
              The end of <span className="text-gradient">tool sprawl.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Most dealerships run 5-7 disconnected vendors - a DMS, a CRM, listing sites, an analytics
              dashboard, a chatbot bolted on - pay for every one, and still can't get a straight answer.
              CognoSales replaces them with a single, fast, AI-native platform.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "One price per seat - every module included",
                "Scale seats up or down as your sales floor changes",
                "Built as one platform - no syncing lag, no broken DMS integrations",
                "AI trained on YOUR store's data, not generic templates",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-brand">
                    <Check className="h-3 w-3 text-brand-foreground" />
                  </span>
                  <span className="text-muted-foreground">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-gradient-brand p-8 shadow-glow">
            <div className="text-xs uppercase tracking-wider text-brand-foreground/80">
              CognoSales - everything included
            </div>
            <div className="mt-2 flex items-baseline gap-2 text-brand-foreground">
              <span className="font-display text-5xl font-bold">$50</span>
              <span className="text-sm opacity-80">CAD/seat per month</span>
            </div>
            <p className="mt-3 text-sm text-brand-foreground/90">
              One bill for your whole stack. Scale seats to the size of your store.
            </p>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[
                "CRM",
                "Analytics",
                "Inventory Management",
                "Chatbot",
                "Conversations",
                "Email Marketing",
                "Calls",
                "Integrations",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 rounded-lg bg-brand-foreground/10 px-3 py-2 text-sm text-brand-foreground">
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>

            <Link to="/pricing" className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand-foreground underline-offset-4 hover:underline">
              See pricing <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto max-w-5xl px-4 py-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 text-center shadow-glow md:p-16">
          <h2 className="font-display text-3xl font-bold text-brand-foreground md:text-5xl">
            Ready to talk to your data?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-foreground/90">
            Join the dealerships using CognoSales to make faster decisions and close more deals.
          </p>
          <div className="mt-8 flex items-center justify-center">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
                Talk to sales <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
