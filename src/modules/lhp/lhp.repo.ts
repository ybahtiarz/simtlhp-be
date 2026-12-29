import { eq, or, and, desc, count, ilike, isNull } from "drizzle-orm";
import { db } from "../../db";
import { CreateLHPInput, UpdateLHPInput, ListQuery } from "./lhp.schema";
import { schema } from "../../db";

export async function insert(data: CreateLHPInput) {
  const [inserted] = await db
    .insert(schema.dataUmumLhp)
    .values(data)
    .returning({ id: schema.dataUmumLhp.id });

  return inserted;
}

export async function update(id: number, data: UpdateLHPInput) {
  const [found] = await db
    .update(schema.dataUmumLhp)
    .set(data)
    .where(eq(schema.dataUmumLhp.id, id))
    .returning();

  return found;
}

export async function softDelete(id: number) {
  const [deleted] = await db
    .update(schema.dataUmumLhp)
    .set({ deletedAt: new Date() })
    .where(
      and(eq(schema.dataUmumLhp.id, id), isNull(schema.dataUmumLhp.deletedAt)),
    )
    .returning({ id: schema.dataUmumLhp.id });

  return deleted;
}

export async function findById(id: number) {
  const [item] = await db
    .select()
    .from(schema.dataUmumLhp)
    .where(eq(schema.dataUmumLhp.id, id));

  return item ?? null;
}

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

export async function countAll(query: ListQuery) {
  const [row] = await db
    .select({ total: count() })
    .from(schema.dataUmumLhp)
    .where(toWhere(query));
  return row.total;
}
