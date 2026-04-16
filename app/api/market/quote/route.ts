import { NextResponse } from "next/server";

import { getMarketQuote } from "@/lib/market";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol");

  if (!symbol) {
    return NextResponse.json({ error: "symbol query parameter is required" }, { status: 400 });
  }

  try {
    const quote = await getMarketQuote(symbol);
    return NextResponse.json(quote);
  } catch {
    return NextResponse.json({ error: "unable to fetch quote" }, { status: 500 });
  }
}
