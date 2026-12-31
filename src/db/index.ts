import { drizzle } from "drizzle-orm/postgres";
import { env } from "../config/env";
import { relations } from "../db/relations";

export const db = drizzle({
  connection: {
    host: env.DB_HOST!,
    port: Number(env.DB_PORT!),
    user: env.DB_USERNAME!,
    password: env.DB_PASSWORD!,
    database: env.DB_DATABASE!,
  },
  relations,
});

export * as schema from "./schema";
export { callPgFn } from "../db/pg-fn";
