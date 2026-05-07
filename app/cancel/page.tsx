import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CancelPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-16">
      <section className="w-full max-w-xl border border-[var(--ink)] bg-[var(--paper-strong)] p-8 shadow-[10px_10px_0_var(--coral)]">
        <p className="text-sm font-black uppercase text-[var(--muted)]">Checkout canceled</p>
        <h1 className="mt-4 text-4xl font-black tracking-normal">No payment was made.</h1>
        <p className="mt-4 leading-7 text-[var(--muted)]">
          The customer returned before completing Stripe Checkout. Bring them
          back to pricing or offer a lighter plan here.
        </p>
        <Link
          className="mt-7 inline-flex min-h-12 items-center gap-2 border border-[var(--ink)] bg-[var(--lime)] px-5 font-bold text-[var(--ink)]"
          href="/#pricing"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Return to pricing
        </Link>
      </section>
    </main>
  );
}
