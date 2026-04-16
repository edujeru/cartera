import { z } from "zod";

import { publicProcedure, router } from "@/server/trpc";

export const dashboardRouter = router({
  summary: publicProcedure.query(() => ({
    portfolioValue: 126430.29,
    dailyPnL: 840.14,
    allocation: [
      { label: "Equities", value: 72 },
      { label: "ETFs", value: 20 },
      { label: "Cash", value: 8 },
    ],
  })),
  watchlist: publicProcedure
    .input(z.object({ symbols: z.array(z.string()).default(["AAPL", "MSFT", "SPY"]) }))
    .query(({ input }) =>
      input.symbols.map((symbol, index) => ({
        symbol,
        price: Number((100 + index * 20 + Math.random() * 10).toFixed(2)),
      })),
    ),
});
