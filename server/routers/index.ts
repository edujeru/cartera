import { router } from "@/server/trpc";

import { alertsRouter } from "@/server/routers/alerts";
import { analysisRouter } from "@/server/routers/analysis";
import { dashboardRouter } from "@/server/routers/dashboard";
import { marketRouter } from "@/server/routers/market";
import { portfolioRouter } from "@/server/routers/portfolio";
import { settingsRouter } from "@/server/routers/settings";

export const appRouter = router({
  dashboard: dashboardRouter,
  market: marketRouter,
  portfolio: portfolioRouter,
  analysis: analysisRouter,
  alerts: alertsRouter,
  settings: settingsRouter,
});

export type AppRouter = typeof appRouter;
