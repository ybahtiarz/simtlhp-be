import { z } from "zod";

/**
 * Skema validasi untuk membuat LHP.
 *
 * @remarks
 * Wajib mengisi nomor dan tanggal LHP, nomor dan tanggal ST, kode obrik, nama obrik
 * kode provinsi, kode kabupaten/kota, kode jenis obrik, kode grup jenis obrik, nama dan NIP penanggung jawab obrik.
 */
export const createLhpSchema = z.object({
  nomorLhp: z.string(),
  tanggalLhp: z.coerce.date().transform((d) => d.toISOString().split("T")[0]),
  nomorSuratTugas: z.string(),
  tanggalSuratTugas: z.coerce
    .date()
    .transform((d) => d.toISOString().split("T")[0]),
  tahunAnggaranObrik: z.number().int().optional(),
  kodeObrik: z.string(),
  namaObrik: z.string(),
  nilaiObrik: z.number().optional(),
  kodeUnitPemeriksa: z.number().int().optional(),
  kodeProvinsi: z.number().int(),
  kodeKabupatenKota: z.string(),
  kodeGroupJenisObrik: z.number().int(),
  kodeJenisObrik: z.number().int(),
  kodeGroupJenisPemeriksaan: z.number().int().optional(),
  kodeJenisPemeriksaan: z.number().int().optional(),
  tahunPkpt: z.number().int().optional(),
  kodeJenisAnggaran: z.number().int().optional(),
  nilaiAnggaranObrik: z.number().optional(),
  realisasiAnggaranObrik: z.number().optional(),
  anggaranObrikYgDiaudit: z.number().optional(),
  nipPenanggungJawabObrik: z.string(),
  namaPenanggungJawabObrik: z.string(),
  pathLhp: z.string().optional(),
});

/**
 * Skema validasi untuk update LHP.
 *
 * @remarks
 * Semua field bersifat optional, menggunakan .partial() dari {@link createLhpSchema}.
 */
export const updateLhpSchema = createLhpSchema.partial();

/**
 * Skema validasi untuk path parameter ID LHP.
 */
export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

/**
 * Skema validasi untuk query parameter.
 *
 * @remarks
 * Khusus untuk daftar LHP, secara default page = 1, limit = 10.
 */
export const listQuerySchema = z.object({
  search: z.string().trim().optional(),
  status: z.coerce.number().int().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

/**
 * Tipe data input untuk membuat LHP diturunkan dari {@link createLhpSchema}.
 */
export type CreateLHPInput = z.infer<typeof createLhpSchema>;

/**
 * Tipe data input untuk mengubah LHP diturunkan dari {@link updateLhpSchema}.
 */
export type UpdateLHPInput = z.infer<typeof updateLhpSchema>;

/**
 * Tipe data query parameter untuk filter dan paginasi daftar LHP diturunkan dari {@link listQuerySchema}.
 */
export type ListQuery = z.infer<typeof listQuerySchema>;
