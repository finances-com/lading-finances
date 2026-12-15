import { z } from "zod";

const envSchema = z.object({
  SITE_URL: z
    .string()
    .trim()
    .url()
    .or(z.literal(""))
    .default(""),
});

export const env = envSchema.parse({
  SITE_URL: process.env.SITE_URL ?? "",
});

export type Env = z.infer<typeof envSchema>;
