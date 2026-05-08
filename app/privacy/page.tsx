import type { Metadata } from "next";
import Link from "next/link";
import { policyEffectiveDate, telegramHandle, telegramUrl } from "../site";

export const metadata: Metadata = {
  title: "隐私说明 | soran-ai",
  description: "ChatGPT 订阅协助服务的信息收集、使用、保密与售后材料处理说明。",
};

const privacySections = [
  {
    title: "一、适用范围",
    body: "本隐私说明适用于本店提供的 ChatGPT 订阅协助、续费协助、取消续费协助、退款申请协助、申诉材料整理、账单查询及相关售后服务。本店非 OpenAI 官方，亦非 OpenAI 授权代理，OpenAI 服务本身的信息处理以 OpenAI 官方政策为准。",
  },
  {
    title: "二、我们可能收集的信息",
    body: "为完成订单和售后处理，本店可能收集客户主动提供的 OpenAI 账号邮箱、订单截图、付款截图、订阅状态截图、官方邮件截图、异常页面截图、扣费时间、扣费金额、订单编号、退款原因、申诉背景说明、登录环境说明、主要使用场景说明等必要材料。",
  },
  {
    title: "三、客户不应提供的信息",
    body: "客户不应向本店提供与订单无关的敏感个人信息、聊天内容、隐私文件、身份证件、银行卡完整号码、完整密码、完整恢复码、完整 API Key 等信息。确需提供用于核验或售后处理的，应先与本店确认必要性，并尽量进行遮挡、打码或脱敏。",
  },
  {
    title: "四、信息使用目的",
    body: "本店仅为订单处理、订阅协助、续费或取消续费、账务核验、退款申请协助、申诉材料整理、售后沟通、争议处理、风险核验及法律法规要求的必要目的使用客户提供的信息。",
  },
  {
    title: "五、付款与 Stripe",
    body: "本站订阅或付款流程可能通过 Stripe Checkout 处理。完整银行卡信息由 Stripe 或相关支付渠道处理，本应用不保存完整卡号。Stripe 可能根据其自身隐私政策处理付款、账单、税务、风控和反欺诈相关信息。",
  },
  {
    title: "六、OpenAI 与第三方处理",
    body: "账号注册、登录、订阅状态、功能开放、地区访问、付款审核、风控、封号、暂停、退款审批等均以 OpenAI 官方系统和审核结果为准。客户提交给 OpenAI、Stripe、支付平台、邮箱服务商、通信平台或其他第三方的信息，由对应第三方按照其自身规则处理。",
  },
  {
    title: "七、信息共享与保密",
    body: "本店不会出售客户个人信息。除完成订单、售后、退款、申诉、账务核验、支付处理、服务运维、法律法规要求或争议处理所必要的情形外，本店不会主动向无关第三方提供客户信息。本店会尽合理努力对客户订单和售后材料予以保密。",
  },
  {
    title: "八、客户账号安全义务",
    body: "客户应自行保护账号密码、验证码、恢复码、API Key、邮箱控制权和支付信息安全。因客户主动泄露账号密码、验证码、恢复码、API Key，或将账号交由第三方使用、共享、出租、转售、拼车、多人共用造成的损失，由客户自行承担。",
  },
  {
    title: "九、保存期限",
    body: "本店仅在订单处理、售后、退款、申诉、账务核验、争议处理、合规留存所需期间保存相关材料。超过必要期限后，本店可删除、匿名化或不再主动使用相关信息。",
  },
  {
    title: "十、查询、更正与删除",
    body: "客户可联系本店查询、更正或请求删除其提供的订单及售后材料。对于账务、争议、合规或法律法规要求必须保留的信息，本店可能需要在必要期限内继续保存。",
  },
] as const;

export default function PrivacyPage() {
  return (
    <main
      className="site-shell min-h-screen overflow-x-clip bg-[var(--background)] text-white"
      lang="zh-CN"
    >
      <div className="aurora aurora-primary" />
      <div className="grid-field" />
      <div className="noise-field" />

      <section className="mx-auto w-full max-w-5xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <Link
          className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent-blue)] transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
          href="/"
        >
          返回 soran-ai 首页
        </Link>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--accent-gold)]">
            信息处理说明 · {policyEffectiveDate} 生效
          </p>
          <h1 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
            隐私说明
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            本页说明本店在 ChatGPT
            订阅协助、退款协助、申诉协助和售后沟通过程中如何处理客户提供的信息。客户不应提供与订单无关的敏感信息；确需提供的，应尽量脱敏。
          </p>

          <div className="mt-12 space-y-10">
            {privacySections.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl font-black tracking-[-0.03em] text-white">
                  {section.title}
                </h2>
                <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3 leading-8 text-[var(--muted)]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <h2 className="text-xl font-black tracking-[-0.02em]">联系</h2>
            <p className="mt-3 leading-8 text-[var(--muted)]">
              如需查询、更正、删除订单材料，或处理隐私与售后问题，请通过
              Telegram 联系{" "}
              <a
                className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-[var(--accent-blue)] underline-offset-4 transition hover:text-[var(--accent-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                href={telegramUrl}
                aria-label={`通过 Telegram 联系 soran-ai：${telegramHandle}`}
              >
                {telegramHandle}
              </a>
              。
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
