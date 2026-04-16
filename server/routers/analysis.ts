import { publicProcedure, router } from "@/server/trpc";

export const analysisRouter = router({
  metrics: publicProcedure.query(() => ({
    totalReturn: 0.18,
    annualizedReturn: 0.11,
    twr: 0.16,
    volatility: 0.22,
    sharpe: 1.14,
    sortino: 1.31,
    maxDrawdown: -0.12,
    var95: -0.035,
  })),
});
