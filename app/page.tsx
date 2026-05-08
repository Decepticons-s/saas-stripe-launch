import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Check,
  CreditCard,
  Gauge,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

const outcomes = [
  "Launch-ready pricing page",
  "Hosted Stripe Checkout",
  "Subscription Price ID support",
  "Vercel deployment path",
];

const metrics = [
  { label: "Activation", value: "38%", tone: "bg-[var(--lime)]" },
  { label: "Pipeline", value: "$18.4K", tone: "bg-[var(--cyan)]" },
  { label: "Churn risk", value: "4.2%", tone: "bg-[var(--coral)]" },
];

const features = [
  {
    icon: BarChart3,
    title: "Revenue command view",
    body: "Track trials, upgrades, and expansion signals in one launch cockpit.",
  },
  {
    icon: CreditCard,
    title: "Checkout without payment drag",
    body: "Stripe hosts the payment page, handles wallet options, and keeps card data off your app.",
  },
  {
    icon: Gauge,
    title: "Built for fast iteration",
    body: "Change copy, pricing, and product positioning without touching the billing flow.",
  },
];

const tickerItems = [
  "SaaS launch",
  "Stripe Checkout",
  "Subscription billing",
  "Vercel ready",
  "Customer Portal next",
  "No custom card form",
];

type FooterSection = {
  id: string;
  title: string;
  links: ReadonlyArray<{
    label: string;
    href: string;
  }>;
};

type SocialBadge = {
  label: string;
  text: string;
  tone: string;
};

const footerSections: ReadonlyArray<FooterSection> = [
  {
    id: "about",
    title: "About Soran AI",
    links: [
      { label: "Overview", href: "#top" },
      { label: "Product", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Checkout", href: "#checkout" },
    ],
  },
  {
    id: "education",
    title: "Education",
    links: [
      { label: "Growth cockpit", href: "#features" },
      { label: "Stripe checkout", href: "#checkout" },
      { label: "Launch checklist", href: "#top" },
      { label: "Billing basics", href: "#pricing" },
    ],
  },
  {
    id: "shop",
    title: "Shop",
    links: [
      { label: "Launch plan", href: "#pricing" },
      { label: "Subscription", href: "#checkout" },
      { label: "Revenue view", href: "#features" },
      { label: "Start now", href: "#checkout" },
    ],
  },
  {
    id: "customer-care",
    title: "Customer care",
    links: [
      { label: "Implementation", href: "#features" },
      { label: "Plan details", href: "#pricing" },
      { label: "Secure checkout", href: "#checkout" },
      { label: "FAQ", href: "#pricing" },
    ],
  },
];

const socialLinks: ReadonlyArray<SocialBadge> = [
  { label: "Facebook", text: "f", tone: "bg-[#4267b2]" },
  { label: "X", text: "𝕏", tone: "bg-[#1d9bf0]" },
  { label: "YouTube", text: "▶", tone: "bg-[#ff2b2b]" },
  { label: "Telegram", text: "↗", tone: "bg-[#2ca5e0]" },
  { label: "WhatsApp", text: "☎", tone: "bg-[#25d366]" },
];

export default function Home() {
  return (
    <main className="launch-shell">
      <div className="grain" />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-5 md:px-8">
        <a className="flex items-center gap-3" href="#top" aria-label="Soran AI home">
          <span className="flex size-9 items-center justify-center border border-[var(--ink)] bg-[var(--lime)]">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <span className="font-semibold">Soran AI</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-[var(--muted)] md:flex">
          <a className="hover:text-[var(--ink)]" href="#features">
            Product
          </a>
          <a className="hover:text-[var(--ink)]" href="#pricing">
            Pricing
          </a>
          <a className="hover:text-[var(--ink)]" href="#checkout">
            Checkout
          </a>
        </nav>
        <form action="/api/checkout" method="POST">
          <button
            className="inline-flex min-h-11 items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-4 text-sm font-semibold text-white shadow-[4px_4px_0_var(--coral)] transition hover:-translate-y-0.5"
            type="submit"
          >
            Start
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </form>
      </header>

      <section
        id="top"
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-5 sm:py-12 md:px-8 lg:min-h-[calc(100svh-84px)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:py-10 xl:gap-12"
      >
        <div className="rise-in max-w-3xl min-w-0">
          <p className="mb-5 inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--paper-strong)] px-3 py-2 text-sm font-semibold text-[var(--muted)]">
            <BadgeCheck className="size-4 text-[var(--violet)]" aria-hidden="true" />
            AI operating layer for SaaS growth
          </p>
          <h1 className="display-type text-[clamp(4rem,9vw,8rem)] font-black uppercase leading-[0.9] tracking-normal text-[var(--ink)]">
            Soran AI
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
            Sell your SaaS with a focused product page and Stripe-hosted
            subscription checkout. Keep launch scope tight, payment handling
            proven, and deployment simple.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <form action="/api/checkout" method="POST">
              <button
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 border border-[var(--ink)] bg-[var(--lime)] px-6 text-base font-black text-[var(--ink)] shadow-[6px_6px_0_var(--ink)] transition hover:-translate-y-0.5 sm:w-auto"
                type="submit"
              >
                Buy subscription
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </form>
            <a
              className="inline-flex min-h-14 items-center justify-center border border-[var(--ink)] bg-[var(--paper-strong)] px-6 text-base font-bold text-[var(--ink)] transition hover:-translate-y-0.5"
              href="#features"
            >
              View product
            </a>
          </div>

          <div className="mt-7 grid gap-3 text-sm text-[var(--muted)] sm:grid-cols-2">
            {outcomes.map((item) => (
              <div className="flex items-center gap-2" key={item}>
                <Check className="size-4 text-[var(--violet)]" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rise-in hero-visual min-w-0 overflow-hidden border border-[var(--ink)] bg-[var(--paper-strong)] p-2 [animation-delay:120ms] sm:p-3">
          <div className="min-w-0 border border-[var(--line)] bg-[#191812] text-white">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 bg-[var(--coral)]" />
                <span className="size-2.5 bg-[var(--lime)]" />
                <span className="size-2.5 bg-[var(--cyan)]" />
              </div>
              <span className="text-xs uppercase text-white/50">Live revenue desk</span>
            </div>

            <div className="grid gap-4 p-3 sm:p-4 md:grid-cols-[minmax(0,1fr)_minmax(10rem,0.64fr)] xl:grid-cols-[minmax(0,1fr)_minmax(12rem,0.64fr)]">
              <div className="border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase text-white/45">MRR forecast</p>
                    <p className="mt-1 text-3xl font-black sm:text-4xl">$42,800</p>
                  </div>
                  <span className="bg-[var(--lime)] px-2 py-1 text-xs font-bold text-[var(--ink)]">
                    +22%
                  </span>
                </div>

                <div className="flex h-[clamp(8rem,18vw,11rem)] items-end gap-2">
                  {[28, 44, 36, 62, 52, 78, 66, 92, 74, 100].map((height, index) => (
                    <div
                      className="flex-1 bg-[var(--lime)]"
                      key={index}
                      style={{ height: `${height}%`, opacity: 0.42 + index * 0.045 }}
                    />
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
                {metrics.map((metric) => (
                  <div className="border border-white/10 bg-white/[0.04] p-4" key={metric.label}>
                    <p className="text-xs uppercase text-white/45">{metric.label}</p>
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <p className="text-xl font-black sm:text-2xl">{metric.value}</p>
                      <span className={`size-9 ${metric.tone}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 p-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {["Trial started", "Checkout paid", "Webhook queued"].map((event) => (
                  <div className="border border-white/10 px-3 py-3 text-sm text-white/72" key={event}>
                    {event}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-[var(--ink)] bg-[var(--ink)] px-4 py-3 text-white sm:px-5">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-bold uppercase">
          {tickerItems.map((item) => (
            <span className="whitespace-nowrap" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <section id="features" className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-5 sm:py-16 md:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="text-sm font-black uppercase text-[var(--coral)]">Product</p>
            <h2 className="mt-3 max-w-md text-4xl font-black tracking-normal lg:text-6xl">
              A sales page wired for real checkout.
            </h2>
          </div>
          <div className="grid gap-4">
            {features.map((feature) => (
              <article
                className="grid gap-4 border border-[var(--line)] bg-[var(--paper-strong)] p-5 sm:grid-cols-[48px_1fr]"
                key={feature.title}
              >
                <div className="flex size-12 items-center justify-center border border-[var(--ink)] bg-white">
                  <feature.icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-black">{feature.title}</h3>
                  <p className="mt-2 leading-7 text-[var(--muted)]">{feature.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-y border-[var(--line)] bg-[var(--paper-strong)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 sm:px-5 sm:py-16 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:py-20">
          <div>
            <p className="text-sm font-black uppercase text-[var(--violet)]">Pricing</p>
            <h2 className="mt-3 text-4xl font-black tracking-normal lg:text-6xl">
              Start with one clean subscription.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              The checkout route reads one Stripe Price ID from your environment,
              so the launch version stays simple. Add tiers after the first sale.
            </p>
          </div>

          <div id="checkout" className="min-w-0 border border-[var(--ink)] bg-[var(--paper)] p-6 shadow-[10px_10px_0_var(--cyan)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase text-[var(--muted)]">Launch plan</p>
                <p className="mt-2 text-5xl font-black">$29</p>
                <p className="mt-1 text-sm text-[var(--muted)]">per month, edit in Stripe</p>
              </div>
              <LockKeyhole className="size-7 text-[var(--violet)]" aria-hidden="true" />
            </div>

            <ul className="mt-7 space-y-3 text-sm text-[var(--muted)]">
              {outcomes.map((item) => (
                <li className="flex items-center gap-2" key={item}>
                  <Check className="size-4 text-[var(--ink)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <form action="/api/checkout" method="POST" className="mt-8">
              <button
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-6 text-base font-black text-white shadow-[6px_6px_0_var(--coral)] transition hover:-translate-y-0.5"
                type="submit"
              >
                Continue to Stripe
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-4 py-20 text-white sm:px-5 md:px-8 lg:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.34fr)]">
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {footerSections.map((section) => (
              <nav key={section.id} aria-labelledby={`${section.id}-footer`}>
                <h2 id={`${section.id}-footer`} className="text-base font-black">
                  {section.title}
                </h2>
                <ul className="mt-6 space-y-4 text-base text-white/50">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a className="transition hover:text-white" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <section aria-labelledby="follow-footer">
            <h2 id="follow-footer" className="text-base font-black">
              Follow
            </h2>
            <p className="mt-3 text-sm text-white/50">Social channels coming soon.</p>
            <div className="mt-5 flex flex-wrap gap-2" aria-hidden="true">
              {socialLinks.map((social) => (
                <span
                  className={`flex size-11 items-center justify-center rounded-[4px] border border-white/10 text-lg font-black text-white ${social.tone}`}
                  key={social.label}
                >
                  {social.text}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="mx-auto mt-16 flex w-full max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p>© Soran AI. All rights reserved.</p>
          <p>Launch pages, billing, and checkout built for focused SaaS teams.</p>
        </div>
      </footer>
    </main>
  );
}
