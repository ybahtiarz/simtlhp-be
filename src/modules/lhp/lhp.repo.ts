import { eq, or, and, desc, count, ilike, isNull, inArray } from "drizzle-orm";
import { db } from "../../db";
import { CreateLHPInput, UpdateLHPInput, ListQuery } from "./lhp.schema";
import { schema } from "../../db";

const { dataUmumLhp, temuan, penyebab, rekomendasi, tindaklanjut } = schema;
/**
 * Menyimpan data umum LHP baru ke dalam database.
 *
 * @param data - Data input untuk membuat LHP (lihat {@link CreateLHPInput})
 * @returns Object berisi `id` dari LHP yang baru saja disimpan
 */
export async function insert(data: CreateLHPInput) {
  const [inserted] = await db
    .insert(schema.dataUmumLhp)
    .values(data)
    .returning({ id: schema.dataUmumLhp.id });

  return inserted;
}

/**
 * Mengubah data umum LHP.
 *
 * @param id - `id` dari data umum LHP yang ingin diubah.
 * @param data - Data input update LHP (lihat {@link UpdateLHPInput}).
 * @returns Objek dari tabel `schema.dataUmumLhp` yang baru saja diubah, atau `null` jika `id` tidak ditemukan. Pastikan cek nilai kembaliannya!
 *
 * @example
 * ```ts
 * const updated = await update(id, data);
 * if (!updated) throw notFound("LHP");
 * ```
 */
export async function update(id: number, data: UpdateLHPInput) {
  const [found] = await db
    .update(schema.dataUmumLhp)
    .set(data)
    .where(eq(schema.dataUmumLhp.id, id))
    .returning();

  return found ?? null;
}

/**
 * Menghapus data umum LHP (tidak benar-benar menghapus, hanya mengisi kolum deleted_at pada database).
 *
 * @param id - `id` dari data umum LHP yang ingin dihapus.
 * @returns Object berisi `id` dari LHP yang baru saja dihapus. atau `null` jika `id` tidak ditemukan. Pastikan cek nilai * * kembaliannya!
 *
 * @example
 * ```ts
 * const deleted = await delete(id);
 * if (!deleted) throw notFound("LHP");
 * ```
 */
export async function softDelete(id: number) {
  return db.transaction(async (tx) => {
    const now = new Date();
    const deleted = { deletedAt: now, updatedAt: now };

    // UPDATE ini sekaligus mengunci baris LHP
    const [row] = await tx
      .update(dataUmumLhp)
      .set(deleted)
      .where(and(eq(dataUmumLhp.id, id), isNull(dataUmumLhp.deletedAt)))
      .returning({ id: dataUmumLhp.id });

    if (!row) return null;

    const temuanIds = tx
      .select({ id: temuan.id })
      .from(temuan)
      .where(eq(temuan.lhpId, id));

    for (const table of [tindaklanjut, rekomendasi, penyebab]) {
      await tx
        .update(table)
        .set(deleted)
        .where(
          and(inArray(table.temuanId, temuanIds), isNull(table.deletedAt)),
        );
    }

    await tx
      .update(temuan)
      .set(deleted)
      .where(and(eq(temuan.lhpId, id), isNull(temuan.deletedAt)));

    return row;
  });
}

/**
 * Mengambil detail data umum LHP berdasarkan `id`.
 *
 * @param id - `id` dari data umum LHP yang ingin dilihat.
 * @returns Object dari data umum LHP atau `null` jika id tidak ditemukan.
 */
export async function findById(id: number) {
  const [item] = await db
    .select()
    .from(schema.dataUmumLhp)
    .where(eq(schema.dataUmumLhp.id, id));

  return item ?? null;
}

/**
 * Menampilkan daftar data umum LHP berdasarkan filter dan paginasi yang diberikan.
 *
 * @remarks
 * Hasil diurutkan berdasarkan `id` terbaru dan hanya mengembalikan kolom ringkasan (nama kolom dalam bentuk camelCase)
 * kondisi filter diproses dengan helper function `toWhere(query)`.
 *
 * @param query - Data query untuk filter dan paginasi daftar data umum LHP (lihat {@link ListQuery})
 * @returns Array dari Object data umum lhp atau array kosong (`[]`) jika tidak ada data yang cocok.
 */
export async function findMany(query: ListQuery) {
  const { page, limit } = query;
  const offset = (page - 1) * limit;

  return db
    .select({
      id: schema.dataUmumLhp.id,
      nomorLhp: schema.dataUmumLhp.nomorLhp,
      tanggalLhp: schema.dataUmumLhp.tanggalLhp,
      nomorSt: schema.dataUmumLhp.nomorSuratTugas,
      tanggalSt: schema.dataUmumLhp.tanggalSuratTugas,
      namaObrik: schema.dataUmumLhp.namaObrik,
      tahunPkpt: schema.dataUmumLhp.tahunPkpt,
      tahunAnggaran: schema.dataUmumLhp.tahunAnggaranObrik,
      jumlahKejadianTp: schema.dataUmumLhp.jumlahKejadianTp,
      nilaiTp: schema.dataUmumLhp.nilaiRpTp,
      jumlahKejadianTpb: schema.dataUmumLhp.jumlahKejadianTpb,
      nilaiTpb: schema.dataUmumLhp.nilaiRpTpb,
      statusLhp: schema.dataUmumLhp.statusLhp,
      jumlahTemuan: schema.dataUmumLhp.jumlahTemuan,
      temuanSelesai: schema.dataUmumLhp.jumlahTemuanSelesai,
      jumlahRekom: schema.dataUmumLhp.jumlahRekomendasi,
      jumlahRekomSelesai: schema.dataUmumLhp.jumlahRekomendasiSelesai,
      totalNilaiRekom: schema.dataUmumLhp.totalNilaiRekomendasi,
      saldoKeuangan: schema.dataUmumLhp.saldoKeuangan,
      statusLha: schema.dataUmumLhp.status,
    })
    .from(schema.dataUmumLhp)
    .where(toWhere(query))
    .limit(limit)
    .offset(offset)
    .orderBy(desc(schema.dataUmumLhp.id));
}

/**
 * Menyusun kondisi filter pencarian (`WHERE`) untuk query daftar data umum LHP.
 *
 * @remarks
 * Melakukan pencarian incasesensitif huruf besar/kecil (`ILIKE`) pada kolom
 * `nomorSuratTugas`, `nomorLhp`, dan `namaObrik`.
 *
 * @param query - Objek query parameter yang berisi kata kunci `search` (lihat {@link ListQuery}).
 * @returns Objek kondisi filter Drizzle `SQL`, atau `undefined` jika `search` kosong.
 */
const toWhere = ({ search }: ListQuery) =>
  and(
    search
      ? or(
          ilike(schema.dataUmumLhp.nomorSuratTugas, `%${search}%`),
          ilike(schema.dataUmumLhp.nomorLhp, `%${search}%`),
          ilike(schema.dataUmumLhp.namaObrik, `%${search}%`),
        )
      : undefined,
  );

/**
 * Menghitung total data umum LHP yang sesuai dengan kriteria pencarian.
 *
 * @remarks
 * Menggunakan kondisi filter yang sama dengan {@link findMany} melalui helper `toWhere`,
 * tanpa dibatasi oleh parameter paginasi (`page` dan `limit`).
 *
 * @param query - Parameter filter daftar LHP (lihat {@link ListQuery}).
 * @returns Jumlah total baris data umum LHP yang cocok (`number`).
 */
export async function countAll(query: ListQuery) {
  const [row] = await db
    .select({ total: count() })
    .from(schema.dataUmumLhp)
    .where(toWhere(query));
  return row.total;
}
