import type { Metadata } from "next";

import { AppShell } from "@/components/shared/app-shell";

import "./globals.css";

export const metadata: Metadata = {
  title: "Cartera | Market Tracker & Portfolio Analyzer",
  description: "Self-hosted market tracker and portfolio analysis dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
