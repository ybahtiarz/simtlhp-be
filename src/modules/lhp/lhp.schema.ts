import { z } from "zod";

// Helper untuk schema decimal di db schema
// const decimalSchema = z
//   .union([z.number(), z.string()])
//   .transform((v) => String(v));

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

export const updateLhpSchema = createLhpSchema.partial();

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const listQuerySchema = z.object({
  search: z.string().trim().optional(),
  status: z.coerce.number().int().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type CreateLHPInput = z.infer<typeof createLhpSchema>;
export type UpdateLHPInput = z.infer<typeof updateLhpSchema>;
export type ListQuery = z.infer<typeof listQuerySchema>;
