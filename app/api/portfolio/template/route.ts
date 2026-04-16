import { NextResponse } from "next/server";

const template = `ticker,buy_date,quantity,buy_price,currency,broker\nAAPL,2025-01-01,10,180,USD,Interactive Brokers\n`;

export async function GET() {
  return new NextResponse(template, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=portfolio-template.csv",
    },
  });
}
