import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

const stripeApiVersion = "2026-04-22.dahlia";

const normalizeOrigin = (requestUrl: string) => {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
  const origin = configuredOrigin ?? new URL(requestUrl).origin;

  return origin.replace(/\/$/, "");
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

export async function POST(request: Request) {
  const priceId = process.env.STRIPE_PRICE_ID;

  if (!priceId) {
    return NextResponse.json(
      { error: "Missing STRIPE_PRICE_ID. Add it to your environment variables." },
      { status: 500 },
    );
  }

  try {
    const origin = normalizeOrigin(request.url);
    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      allow_promotion_codes: true,
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
      metadata: {
        product: "Soran AI",
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a Checkout URL." },
        { status: 502 },
      );
    }

    return NextResponse.redirect(session.url, { status: 303 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to create Checkout Session.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
