import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getSubscriptionPlan } from "../../plans";

export const runtime = "nodejs";

const stripeApiVersion = "2026-04-22.dahlia";
const maxCheckoutQuantity = 100;

const getConfiguredOrigin = () => {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;

  if (!configuredOrigin) {
    throw new Error("Missing NEXT_PUBLIC_SITE_URL");
  }

  const url = new URL(configuredOrigin);

  if (process.env.NODE_ENV === "production" && url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must use HTTPS in production");
  }

  return url.origin.replace(/\/$/, "");
};

const getRequiredEnv = (key: string): string => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing ${key}`);
  }

  return value;
};

const getStripe = () => {
  return new Stripe(getRequiredEnv("STRIPE_SECRET_KEY"), {
    apiVersion: stripeApiVersion,
  });
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown checkout error";
};

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const formData = await request.formData();
    const plan = getSubscriptionPlan(formData.get("plan"));

    if (!plan) {
      return NextResponse.json(
        { error: "请选择有效的订阅套餐。" },
        { status: 400 },
      );
    }

    const origin = getConfiguredOrigin();
    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          price: getRequiredEnv(plan.stripePriceEnvKey),
          quantity: 1,
          adjustable_quantity: {
            enabled: true,
            minimum: 1,
            maximum: maxCheckoutQuantity,
          },
        },
      ],
      allow_promotion_codes: true,
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
      metadata: {
        brand: "soran-ai",
        plan: plan.id,
      },
    });

    if (!session.url) {
      throw new Error("Stripe did not return a Checkout URL.");
    }

    return NextResponse.redirect(session.url, { status: 303 });
  } catch (error) {
    console.error("Stripe checkout session creation failed", {
      message: getErrorMessage(error),
    });

    return NextResponse.json(
      { error: "Unable to create Checkout Session." },
      { status: 500 },
    );
  }
}
