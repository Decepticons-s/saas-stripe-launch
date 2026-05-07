import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soran AI - SaaS Operating Layer",
  description:
    "A focused SaaS launch page with Stripe Checkout subscriptions wired in.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
