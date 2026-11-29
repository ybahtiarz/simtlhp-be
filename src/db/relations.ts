import { relations } from "drizzle-orm/relations";
import {
  temuan,
  penyebab,
  rekomendasi,
  dataUmumLhp,
  tindaklanjut,
} from "./schema";

export const penyebabRelations = relations(penyebab, ({ one, many }) => ({
  temuan: one(temuan, {
    fields: [penyebab.temuanId],
    references: [temuan.id],
  }),
  rekomendasis: many(rekomendasi),
  tindaklanjuts: many(tindaklanjut),
}));

export const temuanRelations = relations(temuan, ({ one, many }) => ({
  penyebabs: many(penyebab),
  rekomendasis: many(rekomendasi),
  dataUmumLhp: one(dataUmumLhp, {
    fields: [temuan.lhpId],
    references: [dataUmumLhp.id],
  }),
  tindaklanjuts: many(tindaklanjut),
}));

export const rekomendasiRelations = relations(rekomendasi, ({ one, many }) => ({
  penyebab: one(penyebab, {
    fields: [rekomendasi.penyebabId],
    references: [penyebab.id],
  }),
  temuan: one(temuan, {
    fields: [rekomendasi.temuanId],
    references: [temuan.id],
  }),
  tindaklanjuts: many(tindaklanjut),
}));

export const dataUmumLhpRelations = relations(dataUmumLhp, ({ many }) => ({
  temuans: many(temuan),
}));

export const tindaklanjutRelations = relations(tindaklanjut, ({ one }) => ({
  penyebab: one(penyebab, {
    fields: [tindaklanjut.penyebabId],
    references: [penyebab.id],
  }),
  rekomendasi: one(rekomendasi, {
    fields: [tindaklanjut.rekomendasiId],
    references: [rekomendasi.id],
  }),
  temuan: one(temuan, {
    fields: [tindaklanjut.temuanId],
    references: [temuan.id],
  }),
}));
