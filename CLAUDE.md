# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install dependencies.
- `cp .env.example .env.local` — create the local environment file, then fill in Stripe values.
- `npm run dev` — start the Next.js development server.
- `npm run build` — create a production build.
- `npm run start` — run the production build.
- `npm run typecheck` — run TypeScript validation with `tsc --noEmit`.

There is currently no lint or test script in `package.json`; add scripts before relying on `npm run lint`, full test runs, or single-test commands.

## Required environment

Local development and deployment expect these variables:

- `STRIPE_SECRET_KEY` — server-side Stripe secret key.
- `STRIPE_PLUS_PRICE_ID` — recurring Stripe Price ID for `Plus` at `$20/month`.
- `STRIPE_PRO5X_PRICE_ID` — recurring Stripe Price ID for `Pro 5X` at `$120/month`.
- `STRIPE_PRO20X_PRICE_ID` — recurring Stripe Price ID for `Pro 20X` at `$220/month`.
- `STRIPE_CURSORULTRA_PRICE_ID` — recurring Stripe Price ID for `Cursor Ultra` at `$220/month`.
- `NEXT_PUBLIC_SITE_URL` — canonical app origin used for Stripe success/cancel redirect URLs; this must be updated to the exact production URL after deploy.

## Architecture

This is a small Next.js 16 App Router application for a SaaS landing page with Stripe-hosted subscription checkout.

- `app/page.tsx` is the main marketing/pricing page. It is a server component by default and uses static arrays for feature, metric, ticker, and outcome content. Checkout CTAs are plain POST forms targeting `/api/checkout`, so no client-side state or fetch layer is involved.
- `app/plans.ts` defines the whitelisted subscription plans shared by the homepage and Checkout route: `Plus` at `$20/month`, `Pro 5X` at `$120/month`, `Pro 20X` at `$220/month`, and `Cursor Ultra` at `$220/month`.
- `app/api/checkout/route.ts` is the checkout boundary. It runs on the Node.js runtime, validates required Stripe environment variables and the submitted plan, creates a Stripe Checkout Session in `subscription` mode using the matching configured Stripe Price ID with adjustable quantity, and redirects with HTTP 303 to Stripe's hosted Checkout URL.
- `app/success/page.tsx` and `app/cancel/page.tsx` are post-Checkout landing pages. The success page reads `session_id` from async `searchParams` and displays it when present; neither page verifies Stripe session/payment state.
- `app/layout.tsx` defines global metadata and imports `app/globals.css`.
- Styling uses Tailwind CSS v4 via `@import "tailwindcss"` in `app/globals.css`, with project-level CSS custom properties for the visual palette and a few global animation/helper classes.

## Configuration notes

- `next.config.ts` sets `turbopack.root` to `process.cwd()`.
- `tsconfig.json` has `strict: true`, `moduleResolution: "bundler"`, React JSX transform, and the `@/*` path alias mapped to the repository root.
- Stripe is pinned to API version `2026-04-22.dahlia` in `app/api/checkout/route.ts`; keep this explicit when changing Stripe behavior.
