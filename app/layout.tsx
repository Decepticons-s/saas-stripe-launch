import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "soran-ai - ChatGPT 订阅协助服务",
  description:
    "ChatGPT 订阅协助服务，提供购前须知、Stripe 托管付款、数量选择、售后规则和 Telegram 联系方式。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
