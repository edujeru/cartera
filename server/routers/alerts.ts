import { z } from "zod";

import { publicProcedure, router } from "@/server/trpc";

export const alertsRouter = router({
  list: publicProcedure.query(() => []),
  add: publicProcedure
    .input(z.object({ symbol: z.string().min(1), condition: z.enum(["above", "below"]), threshold: z.number() }))
    .mutation(({ input }) => input),
});
