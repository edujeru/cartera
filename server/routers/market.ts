import { z } from "zod";

import { publicProcedure, router } from "@/server/trpc";

export const marketRouter = router({
  search: publicProcedure
    .input(z.object({ query: z.string().min(1) }))
    .query(({ input }) => {
      const universe = ["AAPL", "MSFT", "SPY", "QQQ", "EUR/USD", "DAX", "NIKKEI"];
      return universe.filter((item) => item.toLowerCase().includes(input.query.toLowerCase()));
    }),
});
