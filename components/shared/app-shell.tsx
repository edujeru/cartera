import Link from "next/link";

import { ThemeToggle } from "@/components/shared/theme-toggle";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/market", label: "Market" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/analysis", label: "Analysis" },
  { href: "/alerts", label: "Alerts" },
  { href: "/settings", label: "Settings" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Cartera</h1>
          <p className="text-sm text-muted-foreground">Market tracker & portfolio analyzer</p>
        </div>
        <ThemeToggle />
      </header>
      <nav className="mb-6 flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-muted"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <main>{children}</main>
    </div>
  );
}
