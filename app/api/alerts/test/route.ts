import { NextResponse } from "next/server";

import { sendEmailNotification, sendTelegramNotification } from "@/lib/notifications";

export async function POST() {
  const [email, telegram] = await Promise.all([
    sendEmailNotification("Cartera test alert", "Your notification channel is configured."),
    sendTelegramNotification("Cartera test alert: your Telegram notifications are configured."),
  ]);

  return NextResponse.json({ email, telegram });
}
