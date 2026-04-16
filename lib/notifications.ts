import nodemailer from "nodemailer";
import { Bot } from "grammy";

export async function sendEmailNotification(subject: string, text: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_TO } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SMTP_FROM || !SMTP_TO) {
    return { delivered: false, reason: "SMTP is not fully configured" };
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({ from: SMTP_FROM, to: SMTP_TO, subject, text });
  return { delivered: true };
}

export async function sendTelegramNotification(message: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return { delivered: false, reason: "Telegram bot token/chat id not configured" };
  }

  const bot = new Bot(token);
  await bot.api.sendMessage(chatId, message);
  return { delivered: true };
}
