import { Card } from "@/components/ui/card";

const marketSummary = [
  { index: "S&P 500", change: "+0.64%" },
  { index: "NASDAQ", change: "+0.71%" },
  { index: "DAX", change: "+0.38%" },
  { index: "IBEX", change: "+0.44%" },
  { index: "Nikkei", change: "-0.08%" },
];

export default function DashboardPage() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Card>
        <h2 className="text-sm text-muted-foreground">Portfolio Value</h2>
        <p className="mt-2 text-3xl font-semibold">$126,430.29</p>
      </Card>
      <Card>
        <h2 className="text-sm text-muted-foreground">Daily P&amp;L</h2>
        <p className="mt-2 text-3xl font-semibold text-green-600">+$840.14</p>
      </Card>
      <Card className="md:col-span-2 xl:col-span-2">
        <h2 className="text-sm text-muted-foreground">Market Summary</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {marketSummary.map((item) => (
            <li key={item.index} className="flex items-center justify-between rounded-md bg-muted px-3 py-2 text-sm">
              <span>{item.index}</span>
              <span>{item.change}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
