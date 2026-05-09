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
import Link from "next/link";
import { subscriptionPlans } from "./plans";
import { telegramHandle, telegramUrl } from "./site";

const navigationLinks = [
  { label: "服务说明", href: "#features" },
  { label: "价格", href: "#pricing" },
  { label: "下单", href: "#checkout" },
] as const;

const trustSignals = [
  "订阅协助服务",
  "官方结果为准",
  "Telegram 售后联系",
] as const;

const features = [
  {
    icon: Cpu,
    title: "ChatGPT 订阅协助",
    body: "为符合官方规则的 ChatGPT 订阅需求提供下单协助；账号状态、功能开放、风控、退款审批等均以 OpenAI 官方结果为准。",
  },
  {
    icon: Gauge,
    title: "套餐与数量选择",
    body: "Stripe Checkout 支持选择数量；套餐可用性、使用规则、退款结果和账号审核结论均以官方及支付渠道实际处理为准。",
  },
  {
    icon: Zap,
    title: "售后规则透明",
    body: "下单前可查看账号风险、退款处理、取消续费时效、账号安全义务和申诉材料要求，避免信息不对称。",
  },
] as const;

const metrics = [
  { label: "服务类型", value: "协助" },
  { label: "套餐", value: "3 个" },
  { label: "联系", value: "Telegram" },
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
          <a
            className="group flex items-center gap-3"
            href="#top"
            aria-label="soran-ai home"
          >
            <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] shadow-[0_0_35px_rgba(139,92,246,0.35)]">
              <span className="absolute inset-0 bg-[linear-gradient(135deg,#8B5CF6,#3B82F6,#F59E0B)] opacity-80" />
              <Sparkles
                className="relative size-5 text-white"
                aria-hidden="true"
              />
            </span>
            <span className="text-base font-semibold tracking-[0.26em] text-white sm:text-lg">
              soran-ai
            </span>
          </a>

          <nav
            className="hidden items-center gap-8 text-sm font-medium text-[var(--muted)] md:flex"
            aria-label="Primary navigation"
          >
            {navigationLinks.map((link) => (
              <a
                className="transition hover:text-white"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <form action="/api/checkout" method="POST">
            <input type="hidden" name="plan" value="pro20x" />
            <button
              className="button-glow inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:ring-offset-2 focus:ring-offset-[var(--background)]"
              type="submit"
            >
              开始下单
            </button>
          </form>
        </div>
      </header>

      <section
        id="top"
        className="relative mx-auto flex min-h-screen w-full max-w-7xl scroll-mt-28 items-center px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-36"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.82fr)]">
          <div className="reveal max-w-4xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-[var(--muted)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
              <BadgeCheck
                className="size-4 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
              ChatGPT 订阅协助服务
            </p>

            <h1 className="max-w-5xl text-balance text-5xl font-black leading-[0.95] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              下单前先看清规则，
              <span className="gradient-text">再完成订阅协助</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              提供 ChatGPT 订阅协助、Stripe 托管付款、数量选择、购前风险告知与
              Telegram 售后联系；账号状态、退款审批和功能开放以官方结果为准。
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <form action="/api/checkout" method="POST">
                <input type="hidden" name="plan" value="pro20x" />
                <button
                  className="hero-cta inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full px-8 text-base font-black text-white transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:ring-offset-2 focus:ring-offset-[var(--background)] sm:w-auto"
                  type="submit"
                >
                  进入 Pro 20X Checkout
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </form>
              <a
                className="inline-flex min-h-16 items-center justify-center rounded-full border border-white/12 bg-white/[0.035] px-8 text-base font-bold text-white/90 backdrop-blur-xl transition hover:border-white/25 hover:bg-white/[0.07]"
                href="#features"
              >
                查看服务说明
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              {trustSignals.map((signal) => (
                <span
                  className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-[var(--muted)]"
                  key={signal}
                >
                  {signal}
                </span>
              ))}
            </div>
          </div>

          <aside
            className="reveal glass-panel relative overflow-hidden rounded-[2rem] p-5 [animation-delay:120ms] sm:p-6"
            aria-label="soran-ai capability dashboard"
          >
            <div className="absolute -right-16 -top-16 size-44 rounded-full bg-[var(--accent-violet)]/25 blur-3xl" />
            <div className="absolute -bottom-20 left-10 size-52 rounded-full bg-[var(--accent-blue)]/20 blur-3xl" />

            <div className="relative rounded-[1.5rem] border border-white/10 bg-black/25 p-4 shadow-2xl sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-white/40">
                    服务核心
                  </p>
                  <p className="mt-2 text-2xl font-black">订阅协助</p>
                </div>
                <LockKeyhole
                  className="size-6 text-[var(--accent-gold)]"
                  aria-hidden="true"
                />
              </div>

              <div className="py-6">
                <div className="orbital-meter mx-auto flex size-60 max-w-full items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                  <div className="flex size-40 items-center justify-center rounded-full border border-white/15 bg-black/40 text-center shadow-[0_0_70px_rgba(59,130,246,0.35)]">
                    <div>
                      <p className="text-5xl font-black tracking-[-0.06em]">
                        3
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.3em] text-white/45">
                        PLANS
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {metrics.map((metric) => (
                  <div
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    key={metric.label}
                  >
                    <p className="text-xs text-white/40">{metric.label}</p>
                    <p className="mt-2 text-lg font-black">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section
        id="features"
        className="relative mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.36em] text-[var(--accent-blue)]">
            服务说明
          </p>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            为需要先确认规则再付款的客户设计。
          </h2>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            soran-ai
            聚焦订阅协助、付款处理、数量选择、售后边界和退款规则展示，避免客户在不了解风险的情况下下单。
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {features.map((feature, index) => (
            <article
              className="reveal feature-card group rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[var(--accent-blue)]/45 hover:bg-white/[0.055]"
              key={feature.title}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="mb-8 flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(139,92,246,0.22),rgba(59,130,246,0.18))] text-[var(--accent-blue)] shadow-[0_0_35px_rgba(59,130,246,0.22)] transition group-hover:scale-110 group-hover:text-white">
                <feature.icon className="size-7" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-black tracking-[-0.03em]">
                {feature.title}
              </h3>
              <p className="mt-4 leading-8 text-[var(--muted)]">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="pricing"
        className="relative scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-gradient-to-r from-transparent via-[var(--accent-blue)]/40 to-transparent" />
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.36em] text-[var(--accent-gold)]">
            订阅协助
          </p>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            一个 Checkout 流程，规则提前说明。
          </h2>
        </div>

        <div
          id="checkout"
          className="mx-auto mt-14 grid max-w-7xl scroll-mt-28 gap-5 lg:grid-cols-3"
        >
          {subscriptionPlans.map((plan, index) => (
            <article
              className="reveal pricing-card relative overflow-hidden rounded-[2.25rem] border border-white/15 bg-[rgba(255,255,255,0.045)] p-1 shadow-[0_0_120px_rgba(139,92,246,0.18)] backdrop-blur-2xl transition duration-300 hover:scale-[1.02] hover:border-[var(--accent-blue)]/60 hover:shadow-[0_0_140px_rgba(59,130,246,0.28)]"
              key={plan.id}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.16),transparent_34%),radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.2),transparent_35%)]" />
              <div className="relative flex h-full flex-col rounded-[2rem] border border-white/10 bg-[rgba(5,8,15,0.76)] p-6 xl:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-gold)]/30 bg-[var(--accent-gold)]/10 px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-[var(--accent-gold)] xl:px-4 xl:text-sm">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    {plan.badge}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/55">
                    数量可选
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-black tracking-[-0.04em] text-white xl:text-3xl">
                  {plan.name}
                </h3>

                <div className="mt-5 flex items-end gap-3">
                  <span className="text-6xl font-black tracking-[-0.08em] text-white xl:text-7xl">
                    ${plan.monthlyPrice}
                  </span>
                  <span className="pb-3 text-base font-semibold text-[var(--muted)]">
                    /月
                  </span>
                </div>

                <p className="mt-5 text-base leading-7 text-[var(--muted)]">
                  {plan.tagline} 下单前请阅读购前须知、退款规则和账号风险告知。
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {plan.benefits.map((benefit) => (
                    <li
                      className="flex items-center gap-3 text-sm leading-6 text-white/86 xl:text-base"
                      key={benefit}
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                        <Check className="size-4" aria-hidden="true" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <form action="/api/checkout" method="POST" className="mt-8">
                  <input type="hidden" name="plan" value={plan.id} />
                  <button
                    className="hero-cta inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl px-5 text-sm font-black text-white transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:ring-offset-2 focus:ring-offset-[#070b13] xl:min-h-16 xl:px-8 xl:text-base"
                    type="submit"
                  >
                    选择 {plan.name}
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 soran-ai. 保留所有权利。</p>
          <p>
            Telegram 联系：{" "}
            <a
              className="inline-flex min-h-11 items-center font-semibold text-white/75 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              href={telegramUrl}
              aria-label={`通过 Telegram 联系 soran-ai：${telegramHandle}`}
            >
              {telegramHandle}
            </a>
          </p>
          <nav className="flex gap-5" aria-label="法务链接">
            <Link
              className="inline-flex min-h-11 items-center transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              href="/privacy"
            >
              隐私说明
            </Link>
            <Link
              className="inline-flex min-h-11 items-center transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              href="/terms"
            >
              购前须知
            </Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
