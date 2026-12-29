import { db } from "../../db";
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

export async function getLHP(id: number) {
  const lhp = await findById(id);
  if (!lhp) {
    throw notFound("LHP");
  }

  return lhp;
}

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

export async function createLHP(data: CreateLHPInput) {
  return insert(data);
}

export async function updateLHP(id: number, data: UpdateLHPInput) {
  return update(id, data);
}

export async function deleteLHP(id: number) {
  const deleted = await softDelete(id);
  if (!deleted) throw notFound("LHP");
}
