import { number, z } from "zod";

// Helper untuk schema decimal di db schema
const decimalSchema = z
  .union([z.number(), z.string()])
  .transform((v) => String(v));

export const createLhpSchema = z.object({
  // Wajib diisi
  nomorLhp: z.string().min(1, "Nomor LHP wajib diisi"),

  // Opsional
  tanggalLhp: z.string().optional(),
  nomorSuratTugas: z.string().optional(),
  tanggalSuratTugas: z.string().optional(),
  tahunAnggaranObrik: z.number().int().optional(),
  kodeObrik: z.string().optional(),
  namaObrik: z.string().optional(),
  nilaiObrik: decimalSchema.optional(),
  nomorLoan: z.string().optional(),
  kodeUnitPemeriksa: z.number().int().optional(),
  kodeWasnal: z.number().int().optional(),
  kodeProvinsi: z.number().int().optional(),
  kodeKabupatenKota: z.string().optional(),
  kodeKecamatan: z.string().optional(),
  kodeJenisLembaga: z.number().int().optional(),
  kodeMenko: z.number().int().optional(),
  kodeDepartemenLpndPemda: z.number().int().optional(),
  kodeGroupJenisObrik: z.number().int().optional(),
  kodeJenisObrik: z.number().int().optional(),
  kodeGroupJenisPemeriksaan: z.number().int().optional(),
  kodeJenisPemeriksaan: z.number().int().optional(),
  tahunPkpt: z.number().int().optional(),
  tanggalEntry: z.string().optional(),
  tanggalPenggabungan: z.string().optional(),
  nomorArsip: z.string().optional(),
  kodeJenisAnggaran: z.number().int().optional(),
  nilaiAnggaranObrik: decimalSchema.optional(),
  realisasiAnggaranObrik: decimalSchema.optional(),
  anggaranObrikYgDiaudit: decimalSchema.optional(),
  jumlahKejadianTp: z.number().int().optional(),
  nilaiRpTp: decimalSchema.optional(),
  jumlahKejadianTpl: z.number().int().optional(),
  nilaiRpTpl: decimalSchema.optional(),
  jumlahKejadianTpb: z.number().int().optional(),
  nilaiRpTpb: decimalSchema.optional(),
  statusLhp: z.number().int().optional(),
  userId: z.string().optional(),
  tanggalUpdateUserId: z.string().optional(),
  tanggalKoreksi: z.string().optional(),
  nipPenanggungJawabObrik: z.string().optional(),
  namaPenanggungJawabObrik: z.string().optional(),
  kodeJenisLembagaKord: z.number().int().optional(),
  kodeMenkoKord: z.number().int().optional(),
  kodeDepartemenLpndPemdaKor: z.number().int().optional(),
  userIdInsert: z.string().optional(),
  jumlahKejadianPotensiKerugi: z.number().int().optional(),
  nilaiRpPotensiKerugian: decimalSchema.optional(),
  pathLhp: z.string().optional(),
  jumlahTemuan: z.number().int().optional(),
  jumlahTemuanSelesai: z.number().int().optional(),
  jumlahRekomendasi: z.number().int().optional(),
  jumlahRekomendasiSelesai: z.number().int().optional(),
  totalNilaiRekomendasi: decimalSchema.optional(),
  saldoKeuangan: decimalSchema.optional(),
  status: z.number().int().optional(),
});

export const updateLhpSchema = createLhpSchema.partial();

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const lhpFilterSchema = z.object({
  keyword: z.string().trim().optional(),
  status: z.coerce.number().int().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type CreateLhpInput = z.infer<typeof createLhpSchema>;
export type UpdateLhpInput = z.infer<typeof updateLhpSchema>;
export type LhpFilter = z.infer<typeof lhpFilterSchema>;
