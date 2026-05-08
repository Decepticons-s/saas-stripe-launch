import {
  ArrowRight,
  BadgeCheck,
  Check,
  Cpu,
  Gauge,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const navigationLinks = [
  { label: "Capabilities", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Access", href: "#checkout" },
] as const;

const trustSignals = ["GPT-5.5 native", "Max-tier quota", "Priority inference"] as const;

const features = [
  {
    icon: Cpu,
    title: "GPT-5.5 Exclusive Access",
    body: "Operate on the frontier model tier with advanced reasoning, long-context synthesis, and production-grade intelligence for demanding work.",
  },
  {
    icon: Gauge,
    title: "Max Tier Limits",
    body: "Move without interruption using the highest available usage allocation, built for professionals who outgrow standard AI plans.",
  },
  {
    icon: Zap,
    title: "Enterprise-Grade Speed",
    body: "Route requests through premium capacity for crisp responses, reduced queueing, and a workflow that keeps pace with your team.",
  },
] as const;

const planBenefits = [
  "Unlimited professional queries",
  "GPT-5.5 native model access",
  "Maximum monthly usage allocation",
  "Priority inference lane",
  "Private workspace-ready sessions",
  "Priority support response window",
] as const;

const metrics = [
  { label: "Inference class", value: "Ultra" },
  { label: "Usage tier", value: "Max" },
  { label: "Access mode", value: "Priority" },
] as const;

export default function Home() {
  return (
    <main className="site-shell min-h-screen overflow-x-clip bg-[var(--background)] text-white">
      <div className="aurora aurora-primary" />
      <div className="aurora aurora-secondary" />
      <div className="grid-field" />
      <div className="noise-field" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[rgba(11,15,25,0.72)] backdrop-blur-2xl">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a className="group flex items-center gap-3" href="#top" aria-label="AI-Pro home">
            <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] shadow-[0_0_35px_rgba(139,92,246,0.35)]">
              <span className="absolute inset-0 bg-[linear-gradient(135deg,#8B5CF6,#3B82F6,#F59E0B)] opacity-80" />
              <Sparkles className="relative size-5 text-white" aria-hidden="true" />
            </span>
            <span className="text-base font-semibold tracking-[0.26em] text-white sm:text-lg">AI-PRO</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[var(--muted)] md:flex" aria-label="Primary navigation">
            {navigationLinks.map((link) => (
              <a className="transition hover:text-white" href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>

          <form action="/api/checkout" method="POST">
            <button className="button-glow inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:ring-offset-2 focus:ring-offset-[var(--background)]" type="submit">
              Get Access
            </button>
          </form>
        </div>
      </header>

      <section id="top" className="relative mx-auto flex min-h-screen w-full max-w-7xl scroll-mt-28 items-center px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-36">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.82fr)]">
          <div className="reveal max-w-4xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-[var(--muted)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
              <BadgeCheck className="size-4 text-[var(--accent-gold)]" aria-hidden="true" />
              Ultimate AI subscription for professionals
            </p>

            <h1 className="max-w-5xl text-balance text-5xl font-black leading-[0.95] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              Unlock the Limits of{" "}
              <span className="gradient-text">Intelligence with GPT-5.5</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              Experience the ultimate AI capability. Uncapped usage, lightning-fast inference, and exclusive access for professionals.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <form action="/api/checkout" method="POST">
                <button className="hero-cta inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full px-8 text-base font-black text-white transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:ring-offset-2 focus:ring-offset-[var(--background)] sm:w-auto" type="submit">
                  Subscribe for $220/mo
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </form>
              <a className="inline-flex min-h-16 items-center justify-center rounded-full border border-white/12 bg-white/[0.035] px-8 text-base font-bold text-white/90 backdrop-blur-xl transition hover:border-white/25 hover:bg-white/[0.07]" href="#features">
                Explore capability
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              {trustSignals.map((signal) => (
                <span className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-[var(--muted)]" key={signal}>
                  {signal}
                </span>
              ))}
            </div>
          </div>

          <aside className="reveal glass-panel relative overflow-hidden rounded-[2rem] p-5 [animation-delay:120ms] sm:p-6" aria-label="AI-Pro capability dashboard">
            <div className="absolute -right-16 -top-16 size-44 rounded-full bg-[var(--accent-violet)]/25 blur-3xl" />
            <div className="absolute -bottom-20 left-10 size-52 rounded-full bg-[var(--accent-blue)]/20 blur-3xl" />

            <div className="relative rounded-[1.5rem] border border-white/10 bg-black/25 p-4 shadow-2xl sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-white/40">Model core</p>
                  <p className="mt-2 text-2xl font-black">GPT-5.5 Ultra</p>
                </div>
                <LockKeyhole className="size-6 text-[var(--accent-gold)]" aria-hidden="true" />
              </div>

              <div className="py-6">
                <div className="orbital-meter mx-auto flex size-60 max-w-full items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                  <div className="flex size-40 items-center justify-center rounded-full border border-white/15 bg-black/40 text-center shadow-[0_0_70px_rgba(59,130,246,0.35)]">
                    <div>
                      <p className="text-5xl font-black tracking-[-0.06em]">220</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.3em] text-white/45">USD / month</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {metrics.map((metric) => (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4" key={metric.label}>
                    <p className="text-xs text-white/40">{metric.label}</p>
                    <p className="mt-2 text-lg font-black">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="features" className="relative mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.36em] text-[var(--accent-blue)]">Core value</p>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Built for teams that need the ceiling removed.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            AI-Pro concentrates the highest-value model access, quota, and speed into one premium subscription.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {features.map((feature, index) => (
            <article className="reveal feature-card group rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[var(--accent-blue)]/45 hover:bg-white/[0.055]" key={feature.title} style={{ animationDelay: `${index * 90}ms` }}>
              <div className="mb-8 flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(139,92,246,0.22),rgba(59,130,246,0.18))] text-[var(--accent-blue)] shadow-[0_0_35px_rgba(59,130,246,0.22)] transition group-hover:scale-110 group-hover:text-white">
                <feature.icon className="size-7" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-black tracking-[-0.03em]">{feature.title}</h3>
              <p className="mt-4 leading-8 text-[var(--muted)]">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="relative scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-gradient-to-r from-transparent via-[var(--accent-blue)]/40 to-transparent" />
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.36em] text-[var(--accent-gold)]">Ultimate edition</p>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            One elite plan. No watered-down tiers.
          </h2>
        </div>

        <div id="checkout" className="reveal pricing-card relative mx-auto mt-14 max-w-xl scroll-mt-28 overflow-hidden rounded-[2.25rem] border border-white/15 bg-[rgba(255,255,255,0.045)] p-1 shadow-[0_0_120px_rgba(139,92,246,0.22)] backdrop-blur-2xl transition duration-300 hover:scale-[1.02] hover:border-[var(--accent-blue)]/60 hover:shadow-[0_0_140px_rgba(59,130,246,0.34)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.18),transparent_34%),radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.2),transparent_35%)]" />
          <div className="relative rounded-[2rem] border border-white/10 bg-[rgba(5,8,15,0.76)] p-7 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-gold)]/30 bg-[var(--accent-gold)]/10 px-4 py-2 text-sm font-black uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Ultimate Edition
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/55">Limited access</span>
            </div>

            <div className="mt-8 flex items-end gap-3">
              <span className="text-7xl font-black tracking-[-0.08em] text-white sm:text-8xl">$220</span>
              <span className="pb-4 text-lg font-semibold text-[var(--muted)]">/month</span>
            </div>

            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              Premium access for professionals who depend on frontier AI output every day.
            </p>

            <ul className="mt-8 space-y-4">
              {planBenefits.map((benefit) => (
                <li className="flex items-center gap-3 text-base text-white/86" key={benefit}>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <form action="/api/checkout" method="POST" className="mt-9">
              <button className="hero-cta inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl px-8 text-base font-black text-white transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:ring-offset-2 focus:ring-offset-[#070b13]" type="submit">
                Start Your Journey
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AI-Pro. All rights reserved.</p>
          <nav className="flex gap-5" aria-label="Legal links">
            <a className="transition hover:text-white" href="/privacy">Privacy</a>
            <a className="transition hover:text-white" href="/terms">Terms</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
