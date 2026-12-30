import { notFound } from "../../lib/errors";
import {
  countAll,
  findById,
  findMany,
  insert,
  update,
  softDelete,
} from "./lhp.repo";
import { CreateLHPInput, ListQuery, UpdateLHPInput } from "./lhp.schema";

/**
 * Mengambil detail data umum LHP berdasarkan ID.
 *
 * @param id - `id` data umum LHP yang dicari.
 * @returns Objek lengkap data umum LHP (lihat {@link findById}).
 * @throws AppError jika data LHP dengan `id` tersebut tidak ditemukan.
 */
export async function getLHP(id: number) {
  const lhp = await findById(id);
  if (!lhp) {
    throw notFound("LHP");
  }

  return lhp;
}

/**
 * Mengambil daftar ringkasan LHP beserta metadata paginasinya.
 *
 * @remarks
 * Menjalankan {@link findMany} dan {@link countAll} secara paralel menggunakan `Promise.all`.
 *
 * @param query - Parameter pencarian dan paginasi daftar LHP (lihat {@link ListQuery}).
 * @returns Objek berisi array `data` ringkasan LHP dan objek `meta` (`page`, `limit`, `total`, `pages`).
 */
export async function listLHP(query: ListQuery) {
  const [data, total] = await Promise.all([
    await findMany(query),
    await countAll(query),
  ]);

  const { page, limit } = query;

  return {
    data,
    meta: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

/**
 * Membuat data umum LHP baru.
 *
 * @param data - Data input LHP (lihat {@link CreateLHPInput}).
 * @returns Objek berisi `id` dari data LHP yang baru dibuat (lihat {@link insert}).
 */
export async function createLHP(data: CreateLHPInput) {
  return insert(data);
}

/**
 * Memperbarui data umum LHP berdasarkan ID.
 *
 * @param id - `id` data umum LHP yang ingin diperbarui.
 * @param data - Data input pembaruan LHP (lihat {@link UpdateLHPInput}).
 * @returns Objek data umum LHP yang telah diperbarui, atau `null` jika `id` tidak ditemukan (lihat {@link update}).
 */
export async function updateLHP(id: number, data: UpdateLHPInput) {
  return update(id, data);
}

/**
 * Menghapus data umum LHP secara soft delete berdasarkan `id`.
 *
 * @param id - `id` data umum LHP yang ingin dihapus.
 * @throws AppError jika data LHP tidak ditemukan atau sudah dihapus sebelumnya.
 */
export async function deleteLHP(id: number) {
  const deleted = await softDelete(id);
  if (!deleted) throw notFound("LHP");
}
