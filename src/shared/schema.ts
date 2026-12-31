import { z } from "zod";

/**
 * Skema validasi untuk query parameter.
 *
 * @remarks
 * Secara default page = 1, limit = 10.
 */
export const listQuerySchema = z.object({
  search: z.string().trim().optional(),
  status: z.coerce.number().int().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

/**
 * Skema validasi untuk path parameter `id`.
 */
export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const lhpIdParamSchema = z.object({
  lhpId: z.coerce.number().int().positive(),
});

/**
 * Tipe data query parameter untuk filter dan paginasi, diturunkan dari {@link listQuerySchema}.
 */
export type ListQuery = z.infer<typeof listQuerySchema>;
