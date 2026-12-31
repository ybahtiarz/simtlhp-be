import { z } from "zod";

/**
 * Skema validasi untuk membuat temuan.
 *
 * @remarks
 * Wajib mengisi kode grup temuan, kode temuan, nilai temuan memo temuan,
 * tahun anggaran dan kode jenis anggaran.
 */
export const createTemuanSchema = z.object({
  kodeGroupTemuan: z.number().int(),
  kodeTemuan: z.number().int(),
  nilaiRpTemuan: z.coerce.number(),
  memoTemuan: z.string(),
  tahunAnggaran: z.number().int(),
  kodeJenisAnggaran: z.number().int(),
  nilaiAnggaranObrik: z.number().optional(),
  realisasiAnggaranObrik: z.number().optional(),
  anggaranObrikYgDiaudit: z.number().optional(),
});

/**
 * Skema validasi untuk upate Temuan.
 *
 * @remarks
 * Semua field bersifat optional, menggunakan `.partial()` dari {@link createTemaunSchema}.
 */
export const updateTemuanSchema = createTemuanSchema.partial();

/**
 * Tipe data input untuk membuat LHP diturunkan dari {@link createLhpSchema}.
 */
export type CreateTemuanInput = z.infer<typeof createTemuanSchema>;

/**
 * Tipe data input untuk mengubah LHP diturunkan dari {@link updateLhpSchema}.
 */
export type UpdateTemuanInput = z.infer<typeof updateTemuanSchema>;
