import { defineRelations } from "drizzle-orm";
import * as schema from "../../src/db/schema";

export const relations = defineRelations(schema, (r) => ({
  penyebab: {
    temuan: r.one.temuan({
      from: r.penyebab.temuanId,
      to: r.temuan.id,
    }),
    rekomendasis: r.many.rekomendasi(),
  },
  temuan: {
    penyebabs: r.many.penyebab(),
    dataUmumLhp: r.one.dataUmumLhp({
      from: r.temuan.lhpId,
      to: r.dataUmumLhp.id,
    }),
  },
  refKodeJenisObrik: {
    refKodeGroupJenisObrik: r.one.refKodeGroupJenisObrik({
      from: r.refKodeJenisObrik.kodeGroupJenisObrik,
      to: r.refKodeGroupJenisObrik.kodeGroupJenisObrik,
    }),
  },
  refKodeGroupJenisObrik: {
    refKodeJenisObriks: r.many.refKodeJenisObrik(),
  },
  refKodeTemuan: {
    refKodeGroupTemuan: r.one.refKodeGroupTemuan({
      from: r.refKodeTemuan.kodeGroupTemuan,
      to: r.refKodeGroupTemuan.kodeGroupTemuan,
    }),
  },
  refKodeGroupTemuan: {
    refKodeTemuans: r.many.refKodeTemuan(),
  },
  refKodeTindaklanjut: {
    refKodeGroupTindaklanjut: r.one.refKodeGroupTindaklanjut({
      from: r.refKodeTindaklanjut.kodeGroupTindaklanjut,
      to: r.refKodeGroupTindaklanjut.kodeGroupTindaklanjut,
    }),
  },
  refKodeGroupTindaklanjut: {
    refKodeTindaklanjuts: r.many.refKodeTindaklanjut(),
  },
  rekomendasi: {
    penyebab: r.one.penyebab({
      from: [r.rekomendasi.penyebabId, r.rekomendasi.temuanId],
      to: [r.penyebab.id, r.penyebab.temuanId],
    }),
    tindaklanjuts: r.many.tindaklanjut(),
  },
  dataUmumLhp: {
    temuans: r.many.temuan(),
  },
  tindaklanjut: {
    rekomendasi: r.one.rekomendasi({
      from: [
        r.tindaklanjut.rekomendasiId,
        r.tindaklanjut.penyebabId,
        r.tindaklanjut.temuanId,
      ],
      to: [r.rekomendasi.id, r.rekomendasi.penyebabId, r.rekomendasi.temuanId],
    }),
  },
}));
