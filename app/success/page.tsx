import Link from "next/link";
import { BadgeCheck, ExternalLink } from "lucide-react";

type SuccessPageProps = {
  searchParams: Promise<{
    session_id?: string;
  }>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id: sessionId } = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center px-5 py-16">
      <section className="w-full max-w-xl border border-[var(--ink)] bg-[var(--paper-strong)] p-8 shadow-[10px_10px_0_var(--lime)]">
        <BadgeCheck className="size-12 text-[var(--violet)]" aria-hidden="true" />
        <h1 className="mt-6 text-4xl font-black tracking-normal">Payment started</h1>
        <p className="mt-4 leading-7 text-[var(--muted)]">
          Stripe accepted the checkout flow. Use this page for onboarding,
          account creation, or a receipt handoff after you finish the product.
        </p>
        {sessionId ? (
          <p className="mt-5 break-all border border-[var(--line)] bg-white px-3 py-2 text-xs text-[var(--muted)]">
            Session: {sessionId}
          </p>
        ) : null}
        <Link
          className="mt-7 inline-flex min-h-12 items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-5 font-bold text-white"
          href="/"
        >
          Back home
          <ExternalLink className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
