import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.coerce.number().default(3000),
  DB_URL: z.string().min(1),
  DB_DATABASE: z.string().min(1),
  DB_PASSWORD: z.string(),
  DB_USERNAME: z.string().min(1),
  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number(),
  JWT_SECRET: z.string().min(1),
});

export const env = envSchema.parse(Bun.env);
