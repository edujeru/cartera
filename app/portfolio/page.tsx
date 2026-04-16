import Link from "next/link";

import { Card } from "@/components/ui/card";

export default function PortfolioPage() {
  return (
    <section className="grid gap-4">
      <Card>
        <h2 className="text-lg font-semibold">Portfolio Management</h2>
        <p className="text-sm text-muted-foreground">
          Import positions from CSV/XLSX using the predefined template or manage holdings manually.
        </p>
        <div className="mt-3">
          <Link href="/api/portfolio/template" className="text-sm font-medium text-blue-600 hover:underline">
            Download template
          </Link>
        </div>
      </Card>
      <Card>
        <h3 className="text-sm font-medium text-muted-foreground">Template columns</h3>
        <p className="mt-2 text-sm">ticker | buy_date | quantity | buy_price | currency | broker (optional)</p>
      </Card>
    </section>
  );
}
