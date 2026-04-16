import { z } from "zod";

import { publicProcedure, router } from "@/server/trpc";

const positionSchema = z.object({
  ticker: z.string().min(1),
  buy_date: z.string().min(1),
  quantity: z.number().positive(),
  buy_price: z.number().positive(),
  currency: z.string().min(1),
  broker: z.string().optional(),
});

export const portfolioRouter = router({
  list: publicProcedure.query(() => []),
  upsert: publicProcedure.input(positionSchema).mutation(({ input }) => input),
  remove: publicProcedure.input(z.object({ ticker: z.string().min(1) })).mutation(({ input }) => input),
});
