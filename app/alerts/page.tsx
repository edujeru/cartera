import { Card } from "@/components/ui/card";

export default function AlertsPage() {
  return (
    <section className="grid gap-4">
      <Card>
        <h2 className="text-lg font-semibold">Alerts & Notifications</h2>
        <p className="text-sm text-muted-foreground">
          Configure price and portfolio alerts delivered by email and Telegram.
        </p>
      </Card>
      <Card>
        <h3 className="text-sm font-medium text-muted-foreground">Test channels</h3>
        <p className="mt-2 text-sm">
          POST <code>/api/alerts/test</code> to send test notifications using your configured settings.
        </p>
      </Card>
    </section>
  );
}
