import { describe, expect, test } from "vitest";
import { getSubscriptionPlan, subscriptionPlans } from "./plans";

describe("subscriptionPlans", () => {
  test("defines the four supported checkout plans in order", () => {
    expect(subscriptionPlans.map((plan) => plan.id)).toEqual([
      "plus",
      "pro5x",
      "pro20x",
      "cursorultra",
    ]);
  });

  test("keeps displayed prices aligned with Stripe price environment keys", () => {
    expect(getSubscriptionPlan("plus")).toMatchObject({
      price: 22,
      stripePriceEnvKey: "STRIPE_PLUS_PRICE_ID",
    });
    expect(getSubscriptionPlan("pro5x")).toMatchObject({
      price: 210,
      stripePriceEnvKey: "STRIPE_PRO5X_PRICE_ID",
    });
    expect(getSubscriptionPlan("pro20x")).toMatchObject({
      price: 210,
      stripePriceEnvKey: "STRIPE_PRO20X_PRICE_ID",
    });
    expect(getSubscriptionPlan("cursorultra")).toMatchObject({
      price: 210,
      stripePriceEnvKey: "STRIPE_CURSORULTRA_PRICE_ID",
    });
  });

  test("rejects unknown or missing plan values", () => {
    expect(getSubscriptionPlan("unknown")).toBeNull();
    expect(getSubscriptionPlan(null)).toBeNull();
  });
});
