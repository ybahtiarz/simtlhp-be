import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { env } from "../config/env";
import * as schema from "./schema";

const poolConnection = mysql.createPool({
  uri: env.DB_URL,
});

export const db = drizzle(poolConnection, {
  schema,
  // schema: { ...schema, ...relations }, // gunakan ini jika ada relations.ts
  mode: "default",
});
