export type PlanId = "plus" | "pro5x" | "pro20x" | "cursorultra";

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  stripeProductName: string;
  stripePriceEnvKey: string;
  badge: string;
  benefits: readonly string[];
}

export const subscriptionPlans: readonly SubscriptionPlan[] = [
  {
    id: "plus",
    name: "Plus",
    tagline: "适合需要 ChatGPT Plus 订阅协助的客户。",
    monthlyPrice: 20,
    stripeProductName: "soran-ai Plus",
    stripePriceEnvKey: "STRIPE_PLUS_PRICE_ID",
    badge: "基础协助",
    benefits: [
      "ChatGPT Plus 订阅协助",
      "按所选数量计算 $20/月",
      "Stripe 托管付款",
      "Checkout 页面可选择数量",
      "Telegram 售后联系",
    ],
  },
  {
    id: "pro5x",
    name: "Pro 5X",
    tagline: "适合需要稳定订阅协助和基础高频使用的客户。",
    monthlyPrice: 120,
    stripeProductName: "soran-ai Pro 5X",
    stripePriceEnvKey: "STRIPE_PRO5X_PRICE_ID",
    badge: "入门协助",
    benefits: [
      "ChatGPT 订阅协助",
      "按所选数量计算 $120/月",
      "Stripe 托管付款",
      "Checkout 页面可选择数量",
      "Telegram 售后联系",
    ],
  },
  {
    id: "pro20x",
    name: "Pro 20X",
    tagline: "适合需要更高规格 ChatGPT 订阅协助和明确售后边界的客户。",
    monthlyPrice: 220,
    stripeProductName: "soran-ai Pro 20X",
    stripePriceEnvKey: "STRIPE_PRO20X_PRICE_ID",
    badge: "高阶协助",
    benefits: [
      "ChatGPT Pro 20X 订阅协助",
      "按所选数量计算 $220/月",
      "Stripe 托管付款",
      "Checkout 页面可选择数量",
      "Telegram 售后联系",
    ],
  },
  {
    id: "cursorultra",
    name: "Cursor Ultra",
    tagline: "适合需要 Cursor Ultra 订阅协助和清晰售后规则的客户。",
    monthlyPrice: 220,
    stripeProductName: "soran-ai Cursor Ultra",
    stripePriceEnvKey: "STRIPE_CURSORULTRA_PRICE_ID",
    badge: "Cursor 协助",
    benefits: [
      "Cursor Ultra 订阅协助",
      "按所选数量计算 $220/月",
      "Stripe 托管付款",
      "Checkout 页面可选择数量",
      "Telegram 售后联系",
    ],
  },
] as const;

export const getSubscriptionPlan = (
  planId: FormDataEntryValue | null,
): SubscriptionPlan | null => {
  if (typeof planId !== "string") {
    return null;
  }

  return subscriptionPlans.find((plan) => plan.id === planId) ?? null;
};
