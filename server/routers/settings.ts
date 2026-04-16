import { z } from "zod";

import { publicProcedure, router } from "@/server/trpc";

const settingsSchema = z.object({
  telegramBotToken: z.string().optional(),
  telegramChatId: z.string().optional(),
  smtpHost: z.string().optional(),
  smtpPort: z.number().optional(),
  smtpUser: z.string().optional(),
  smtpPass: z.string().optional(),
  twelveDataApiKey: z.string().optional(),
  baseCurrency: z.string().default("USD"),
});

export const settingsRouter = router({
  get: publicProcedure.query(() => ({ baseCurrency: "USD" })),
  save: publicProcedure.input(settingsSchema).mutation(({ input }) => input),
});
