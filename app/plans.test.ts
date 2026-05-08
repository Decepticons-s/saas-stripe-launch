import { describe, expect, test } from "vitest";
import { getSubscriptionPlan, subscriptionPlans } from "./plans";

describe("subscriptionPlans", () => {
  test("defines the three supported checkout plans", () => {
    expect(subscriptionPlans.map((plan) => plan.id)).toEqual([
      "pro5x",
      "pro20x",
      "cursorultra",
    ]);
  });

  test("keeps displayed prices aligned with Stripe price environment keys", () => {
    expect(getSubscriptionPlan("pro5x")).toMatchObject({
      monthlyPrice: 120,
      stripePriceEnvKey: "STRIPE_PRO5X_PRICE_ID",
    });
    expect(getSubscriptionPlan("pro20x")).toMatchObject({
      monthlyPrice: 220,
      stripePriceEnvKey: "STRIPE_PRO20X_PRICE_ID",
    });
    expect(getSubscriptionPlan("cursorultra")).toMatchObject({
      monthlyPrice: 220,
      stripePriceEnvKey: "STRIPE_CURSORULTRA_PRICE_ID",
    });
  });

  test("rejects unknown or missing plan values", () => {
    expect(getSubscriptionPlan("unknown")).toBeNull();
    expect(getSubscriptionPlan(null)).toBeNull();
  });
});
