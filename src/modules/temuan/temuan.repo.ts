import {
  eq,
  and,
  desc,
  count,
  ilike,
  isNull,
  max,
  sql,
  getTableColumns,
} from "drizzle-orm";
import { db, schema, callPgFn } from "../../db";
import type { CreateTemuanInput, UpdateTemuanInput } from "./temuan.schema";
import type { ListQuery } from "../../shared/schema";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
const { dataUmumLhp, temuan, penyebab, rekomendasi, tindaklanjut } = schema;
const isActive = and(isNull(temuan.deletedAt), isNull(dataUmumLhp.deletedAt));

/**
 * Menyimpan temuan baru ke dalam database.
 *
 * @remarks
 * Mengunci data umum lhp, men-generate nomor terakhir temuan,
 * menyimpan temuan baru ke database dengan dan mengupdate ringkasan pada tabel data umum lhp (nilai temuan)
 *
 * @param lhpId - `id` data umum LHP induk.
 * @param data - Data input temuan (lihat {@link CreateTemuanInput}).
 * @returns Objek berisi `id` dan `nomorTemuan` yang baru disimpan, atau `null` jika LHP induk tidak ditemukan.
 */
export async function insert(lhpId: number, data: CreateTemuanInput) {
  return db.transaction(async (tx) => {
    // kalau lhpId tidak ada return null
    if (!(await lockLhp(tx, lhpId))) return null;

    const [last] = await tx
      .select({ nomor: max(temuan.nomorTemuan) })
      .from(temuan)
      .where(and(eq(temuan.lhpId, lhpId), isNull(temuan.deletedAt)));

    const [row] = await tx
      .insert(temuan)
      .values({ ...data, lhpId, nomorTemuan: (last.nomor ?? 0) + 1 })
      .returning({ id: temuan.id, nomorTemuan: temuan.nomorTemuan });

    await tx
      .update(dataUmumLhp)
      .set({
        jumlahTemuan: sql`${dataUmumLhp.jumlahTemuan} + 1`,
        nilaiRpTp: sql`${dataUmumLhp.nilaiRpTp} + ${data.nilaiRpTemuan ?? 0}`,
        updatedAt: new Date(),
      })
      .where(eq(dataUmumLhp.id, lhpId));

    return row;
  });
}

/**
 * Memperbarui data temuan dan menyesuaikan selisih nilai pada ringkasan LHP induk.
 *
 * @remarks
 * Mengunci, mengupdate temuan dan menyesuaikan ringkasan pada
 * tabel data umum lhp (nilai temuan)
 *
 * @param id - ID temuan aktif yang ingin diubah.
 * @param data - Data input pembaruan temuan (lihat {@link UpdateTemuanInput}).
 * @returns Objek berisi `id`, `lhpId`, dan `nomorTemuan` yang diperbarui, atau `null` jika temuan tidak ditemukan atau sudah dihapus.
 */
export async function update(id: number, data: UpdateTemuanInput) {
  return db.transaction(async (tx) => {
    const old = await lockTemuan(tx, id);
    if (!old) return null;

    const [row] = await tx
      .update(temuan)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(temuan.id, id))
      .returning();

    const selisih = sql`${row.nilaiRpTemuan ?? 0}::numeric - ${old.nilaiRpTemuan ?? 0}::numeric`;

    await tx
      .update(dataUmumLhp)
      .set({
        nilaiRpTp: sql`${dataUmumLhp.nilaiRpTp} + (${selisih})`,
        updatedAt: new Date(),
      })
      .where(eq(dataUmumLhp.id, old.lhpId));

    return { id, lhpId: old.lhpId, nomorTemuan: row.nomorTemuan };
  });
}

/**
 * Melakukan soft delete pada temuan dan mengurangi ringkasan jumlah serta nilai temuan pada LHP induk.
 *
 * @remarks
 * Mengunci dan menghapus (soft delete) temuan beserta hirarki di bawahnya (penyebab, rekom dan tl)
 *
 * @param id - `id` temuan yang ingin dihapus.
 * @returns Objek berisi `id` temuan yang dihapus dan `lhpId` induknya, atau `null` jika temuan tidak ditemukan atau sudah dihapus sebelumnya.
 */
export async function softDelete(id: number) {
  return db.transaction(async (tx) => {
    const old = await lockTemuan(tx, id);
    if (!old) return null;

    const now = new Date();

    for (const table of [tindaklanjut, rekomendasi, penyebab]) {
      await tx
        .update(table)
        .set({ deletedAt: now, updatedAt: now })
        .where(and(eq(table.temuanId, id), isNull(table.deletedAt)));
    }

    await tx
      .update(temuan)
      .set({ deletedAt: now, updatedAt: now })
      .where(eq(temuan.id, id));

    await tx
      .update(dataUmumLhp)
      .set({
        jumlahTemuan: sql`greatest(${dataUmumLhp.jumlahTemuan} - 1, 0)`,
        nilaiRpTp: sql`greatest(${dataUmumLhp.nilaiRpTp} - ${old.nilaiRpTemuan ?? 0}, 0)`,
        updatedAt: now,
      })
      .where(eq(dataUmumLhp.id, old.lhpId));

    return { id, lhpId: old.lhpId };
  });
}

/**
 * Mengambil detail temuan aktif berdasarkan `id`.
 *
 * @param id - `id` temuan yang dicari.
 * @returns Objek lengkap data temuan, atau `null` jika `id` tidak ditemukan atau sudah dihapus.
 */
export async function findById(id: number) {
  const [result] = await db
    .select(getTableColumns(temuan))
    .from(temuan)
    .innerJoin(dataUmumLhp, eq(temuan.lhpId, dataUmumLhp.id))
    .where(and(eq(temuan.id, id), isActive));

  return result ?? null;
}

/**
 * Mengambil daftar temuan aktif dengan dukungan filter pencarian dan paginasi.
 *
 * @remarks
 * Data diurutkan berdasarkan `id` terbaru (`DESC`) dan mengecualikan temuan yang
 * telah di-soft delete (`deletedAt` tidak `null`). Kondisi filter diproses melalui {@link toWhere}.
 *
 * @param query - Parameter filter dan paginasi daftar temuan (lihat {@link ListQuery}).
 * @returns Array berisi objek data temuan aktif, atau array kosong (`[]`) jika tidak ada data yang cocok.
 */
export async function findMany(query: ListQuery) {
  const { page, limit } = query;

  return db
    .select(getTableColumns(temuan))
    .from(temuan)
    .innerJoin(dataUmumLhp, eq(temuan.lhpId, dataUmumLhp.id))
    .where(toWhere(query))
    .orderBy(desc(temuan.id))
    .limit(limit)
    .offset((page - 1) * limit);
}

/**
 * Menyusun kondisi filter (`WHERE`) untuk query daftar temuan aktif.
 *
 * @remarks
 * Selalu menyertakan filter `deletedAt IS NULL` agar memanfaatkan partial index
 * dan mendukung pencarian tidak peka huruf besar/kecil (`ILIKE`) pada kolom `memoTemuan`.
 *
 * @param query - Objek query parameter yang berisi kata kunci `search` (lihat {@link ListQuery}).
 * @returns Objek kondisi filter Drizzle `SQL`.
 */
const toWhere = ({ search }: ListQuery) => {
  return and(
    isActive,
    search ? ilike(temuan.memoTemuan, `%${search}%`) : undefined,
  );
};

/**
 * Menghitung total data temuan aktif yang sesuai dengan kriteria pencarian.
 *
 * @remarks
 * Menggunakan kondisi filter yang sama dengan {@link findMany} melalui helper {@link toWhere}
 * (mengecualikan data yang sudah di-soft delete), tanpa dibatasi oleh parameter paginasi (`page` dan `limit`).
 *
 * @param query - Parameter filter daftar temuan (lihat {@link ListQuery}).
 * @returns Jumlah total baris temuan aktif yang cocok (`number`).
 */
export async function countAll(query: ListQuery) {
  const [row] = await db
    .select({ total: count() })
    .from(temuan)
    .where(toWhere(query));
  return row.total;
}

async function lockLhp(tx: Tx, lhpId: number) {
  const [row] = await tx
    .select({ id: dataUmumLhp.id })
    .from(dataUmumLhp)
    .where(and(eq(dataUmumLhp.id, lhpId), isNull(dataUmumLhp.deletedAt)))
    .for("update");

  return Boolean(row);
}

async function lockTemuan(tx: Tx, id: number) {
  const byId = and(eq(temuan.id, id), isNull(temuan.deletedAt));

  const [ref] = await tx
    .select({ lhpId: temuan.lhpId })
    .from(temuan)
    .where(byId);
  if (!ref || !(await lockLhp(tx, ref.lhpId))) return null;

  const [row] = await tx.select().from(temuan).where(byId);
  return row ?? null;
}
