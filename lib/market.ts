import yahooFinance from "yahoo-finance2";

const TWELVE_DATA_URL = "https://api.twelvedata.com/quote";

export async function getMarketQuote(symbol: string) {
  const apiKey = process.env.TWELVE_DATA_API_KEY;

  if (apiKey) {
    const response = await fetch(`${TWELVE_DATA_URL}?symbol=${encodeURIComponent(symbol)}&apikey=${apiKey}`, {
      next: { revalidate: 60 },
    });
    if (response.ok) {
      const data = (await response.json()) as { close?: string; symbol?: string };
      if (data.close) {
        return { symbol: data.symbol ?? symbol, price: Number(data.close), source: "twelve-data" };
      }
    }
  }

  try {
    const quote = (await yahooFinance.quote(symbol)) as { regularMarketPrice?: number };
    return { symbol, price: quote.regularMarketPrice ?? 0, source: "yahoo-finance" };
  } catch {
    return { symbol, price: 0, source: "unavailable" };
  }
}
