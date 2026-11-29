import { and, eq, like, desc, count, or } from "drizzle-orm";
import { db } from "../../db";
import { dataUmumLhp as lhp } from "../../db/schema";
import type { CreateLhpInput, LhpFilter, UpdateLhpInput } from "./lhp.schema";

export const lhpService = {
  async findById(id: number) {
    const [item] = await db.select().from(lhp).where(eq(lhp.id, id));

    return item ?? null;
  },
  async findAll(query: LhpFilter) {
    const { page, limit, keyword, status } = query;
    const offset = (page - 1) * limit;

    const conditions = [];

    if (keyword) {
      conditions.push(
        or(
          like(lhp.nomorSuratTugas, `%${keyword}%`),
          like(lhp.nomorLhp, `%${keyword}%`),
          like(lhp.namaObrik, `%${keyword}%`),
        ),
      );
    }

    if (status) {
      conditions.push(eq(lhp.status, status));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [items, [rowCount]] = await Promise.all([
      db
        .select({
          id: lhp.id,
          nomorLhp: lhp.nomorLhp,
          tanggalLhp: lhp.tanggalLhp,
          nomorSt: lhp.nomorSuratTugas,
          tanggalSt: lhp.tanggalSuratTugas,
          namaObrik: lhp.namaObrik,
          tahunPkpt: lhp.tahunPkpt,
          tahunAnggaran: lhp.tahunAnggaranObrik,
          jumlahKejadianTp: lhp.jumlahKejadianTp,
          nilaiTp: lhp.nilaiRpTp,
          jumlahKejadianTpb: lhp.jumlahKejadianTpb,
          nilaiTpb: lhp.nilaiRpTpb,
          statusLhp: lhp.statusLhp,
          jumlahTemuan: lhp.jumlahTemuan,
          temuanSelesai: lhp.jumlahTemuanSelesai,
          jumlahRekom: lhp.jumlahRekomendasi,
          jumlahRekomSelesai: lhp.jumlahRekomendasiSelesai,
          totalNilaiRekom: lhp.totalNilaiRekomendasi,
          saldoKeuangan: lhp.saldoKeuangan,
          statusLha: lhp.status,
        })
        .from(lhp)
        .where(whereClause)
        .limit(limit)
        .offset(offset)
        .orderBy(desc(lhp.id)),
      db.select({ total: count() }).from(lhp).where(whereClause),
    ]);

    const total = Number(rowCount.total);

    return {
      items,
      page: page,
      limit: limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  },
  async create(data: CreateLhpInput) {
    const [inserted] = await db.insert(lhp).values(data).$returningId();

    return { id: inserted?.id, ...data };
  },
  async update(id: number, data: UpdateLhpInput) {
    await db.update(lhp).set(data).where(eq(lhp.id, id));

    return await this.findById(id);
  },
  async remove(id: number) {
    const existing = await this.findById(id);
    if (!existing) return null;

    await db.delete(lhp).where(eq(lhp.id, id));
    return existing;
  },
};
