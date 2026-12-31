import { notFound } from "../../lib/errors";
import {
  countAll,
  findById,
  findMany,
  insert,
  update,
  softDelete,
} from "./temuan.repo";
import type { CreateTemuanInput, UpdateTemuanInput } from "./temuan.schema";
import { ListQuery } from "../../shared/schema";

export async function getTemuan(id: number) {
  const temuan = await findById(id);
  if (!temuan) throw notFound("Temuan");

  return temuan;
}

export async function listTemuan(query: ListQuery) {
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

export async function createTemuan(lhpId: number, data: CreateTemuanInput) {
  const created = await insert(lhpId, data);
  if (!created) throw notFound("LHP");
  return created;
}

export async function updateTemuan(id: number, data: UpdateTemuanInput) {
  const updated = await update(id, data);
  if (!updated) throw notFound("Temuan");
  return updated;
}

export async function deleteTemuan(id: number) {
  const deleted = await softDelete(id);
  if (!deleted) throw notFound("Temuan");
}
