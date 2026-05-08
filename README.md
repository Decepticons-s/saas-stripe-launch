# SaaS Stripe Launch Page

A focused Next.js sales page with Stripe Checkout subscriptions wired in.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
cp .env.example .env.local
```

3. Fill in:

```bash
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRO5X_PRICE_ID=price_...
STRIPE_PRO20X_PRICE_ID=price_...
STRIPE_CURSORULTRA_PRICE_ID=price_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Stripe setup

- Create recurring monthly Stripe Prices for `soran-ai Pro 5X`, `soran-ai Pro 20X`, and `soran-ai Cursor Ultra`.
- Set `STRIPE_PRO5X_PRICE_ID` to the `Pro 5X` `$120/month` Price ID.
- Set `STRIPE_PRO20X_PRICE_ID` to the `Pro 20X` `$220/month` Price ID.
- Set `STRIPE_CURSORULTRA_PRICE_ID` to the `Cursor Ultra` `$220/month` Price ID.
- The Checkout route accepts a whitelisted `plan` form value and uses the matching Stripe Price ID.
- Both plans use Stripe-hosted Checkout with adjustable quantity enabled.
- Add Stripe Customer Portal later for plan changes, cancellations, and payment method updates.

## Deploy on Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add these environment variables in Vercel:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PRO5X_PRICE_ID`
   - `STRIPE_PRO20X_PRICE_ID`
   - `STRIPE_CURSORULTRA_PRICE_ID`
   - `NEXT_PUBLIC_SITE_URL`, using your production domain
4. Deploy.

After deployment, update `NEXT_PUBLIC_SITE_URL` to the exact production URL so Stripe redirects back to the right success and cancel pages.
