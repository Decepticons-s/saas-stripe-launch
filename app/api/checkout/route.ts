import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

const stripeApiVersion = "2026-04-22.dahlia";
const stripeProductId = "prod_UTmO9KOnHFWe9v";
const subscriptionUnitAmount = 22_000;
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

const getStripe = () => {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY");
  }

  return new Stripe(secretKey, {
    apiVersion: stripeApiVersion,
  });
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown checkout error";
};

export async function POST(): Promise<NextResponse> {
  try {
    const origin = getConfiguredOrigin();
    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product: stripeProductId,
            recurring: {
              interval: "month",
            },
            unit_amount: subscriptionUnitAmount,
          },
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
        product: "AI-Pro",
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
