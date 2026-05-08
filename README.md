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
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Stripe setup

- The Checkout route uses Stripe Product `prod_UTmO9KOnHFWe9v`.
- Checkout creates a `$220/month` recurring line item with adjustable quantity enabled.
- Use Checkout Sessions for the hosted payment page.
- Add Stripe Customer Portal later for plan changes, cancellations, and payment method updates.

## Deploy on Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add these environment variables in Vercel:
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_SITE_URL`, using your production domain
4. Deploy.

After deployment, update `NEXT_PUBLIC_SITE_URL` to the exact production URL so Stripe redirects back to the right success and cancel pages.
