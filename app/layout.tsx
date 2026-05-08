import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-Pro - GPT-5.5 Ultimate Access",
  description:
    "Premium AI subscription landing page for GPT-5.5 access, max-tier usage, and priority inference.",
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
