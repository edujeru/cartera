import { Card } from "@/components/ui/card";

const envs = [
  "DATABASE_URL",
  "TWELVE_DATA_API_KEY",
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_CHAT_ID",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "SMTP_FROM",
  "SMTP_TO",
  "BASE_CURRENCY",
];

export default function SettingsPage() {
  return (
    <section className="grid gap-4">
      <Card>
        <h2 className="text-lg font-semibold">Settings</h2>
        <p className="text-sm text-muted-foreground">
          Configure notification channels, market data API key, and base currency in <code>.env</code>.
        </p>
      </Card>
      <Card>
        <h3 className="text-sm font-medium text-muted-foreground">Environment variables</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {envs.map((env) => (
            <li key={env} className="rounded-md bg-muted px-3 py-2 font-mono">
              {env}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
