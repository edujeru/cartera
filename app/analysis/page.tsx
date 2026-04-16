import { Card } from "@/components/ui/card";

const metrics = [
  ["Total return", "18.0%"],
  ["Annualized return", "11.0%"],
  ["TWR", "16.0%"],
  ["Volatility", "22.0%"],
  ["Sharpe", "1.14"],
  ["Sortino", "1.31"],
  ["Max drawdown", "-12.0%"],
  ["VaR (95%)", "-3.5%"],
];

export default function AnalysisPage() {
  return (
    <section className="grid gap-4 md:grid-cols-2">
      <Card>
        <h2 className="text-lg font-semibold">Portfolio Analysis</h2>
        <p className="text-sm text-muted-foreground">Performance, risk, diversification and correlation overview.</p>
      </Card>
      <Card>
        <h3 className="text-sm font-medium text-muted-foreground">Risk & performance metrics</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {metrics.map(([label, value]) => (
            <li key={label} className="flex items-center justify-between rounded-md bg-muted px-3 py-2">
              <span>{label}</span>
              <span className="font-medium">{value}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
