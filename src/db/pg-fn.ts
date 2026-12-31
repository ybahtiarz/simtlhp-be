import { db } from "./index";
import { sql } from "drizzle-orm";
/**
 * Memanggil PostgreSQL function dan mengembalikan baris hasilnya.
 *
 * @param fnName - Nama function di PostgreSQL.
 * @param args - Daftar argumen yang diteruskan ke function sesuai urutan parameternya.
 * @returns Array berisi objek baris hasil kembalian function.
 */
export async function callPgFn<T extends Record<string, unknown>>(
  fnName: string,
  args: unknown[] = [],
): Promise<T[]> {
  const params =
    args.length > 0
      ? sql.join(
          args.map((arg) => sql`${arg ?? null}`),
          sql`, `,
        )
      : sql``;

  const result = await db.execute<T>(
    sql`SELECT * FROM ${sql.identifier(fnName)}(${params});`,
  );

  return result.rows as T[];
}
