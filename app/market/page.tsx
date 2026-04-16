import { MiniChart } from "@/components/charts/mini-chart";
import { Card } from "@/components/ui/card";

export default function MarketPage() {
  return (
    <section className="grid gap-4">
      <Card>
        <h2 className="text-lg font-semibold">Market Explorer</h2>
        <p className="text-sm text-muted-foreground">Search stocks, ETFs, forex pairs, indices and commodities.</p>
      </Card>
      <Card>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Interactive chart (line preview)</h3>
        <MiniChart />
      </Card>
    </section>
  );
}
