import {
  pgTable,
  integer,
  bigserial,
  text,
  bigint,
  date,
  numeric,
  timestamp,
  index,
  uniqueIndex,
  foreignKey,
  unique,
  pgView,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const dataUmumLhp = pgTable(
  "data_umum_lhp",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    nomorLhp: text("nomor_lhp").notNull(),
    tanggalLhp: date("tanggal_lhp").notNull(),
    nomorSuratTugas: text("nomor_surat_tugas").notNull(),
    tanggalSuratTugas: date("tanggal_surat_tugas").notNull(),
    tahunAnggaranObrik: integer("tahun_anggaran_obrik"),
    kodeObrik: text("kode_obrik"),
    namaObrik: text("nama_obrik"),
    nilaiObrik: numeric("nilai_obrik", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    nomorLoan: text("nomor_loan"),
    kodeUnitPemeriksa: bigint("kode_unit_pemeriksa", { mode: "number" }),
    kodeWasnal: bigint("kode_wasnal", { mode: "number" }),
    kodeProvinsi: bigint("kode_provinsi", { mode: "number" }),
    kodeKabupatenKota: text("kode_kabupaten_kota"),
    kodeKecamatan: text("kode_kecamatan"),
    kodeJenisLembaga: bigint("kode_jenis_lembaga", { mode: "number" }),
    kodeMenko: bigint("kode_menko", { mode: "number" }),
    kodeDepartemenLpndPemda: bigint("kode_departemen_lpnd_pemda", {
      mode: "number",
    }),
    kodeGroupJenisObrik: bigint("kode_group_jenis_obrik", { mode: "number" }),
    kodeJenisObrik: bigint("kode_jenis_obrik", { mode: "number" }),
    kodeGroupJenisPemeriksaan: bigint("kode_group_jenis_pemeriksaan", {
      mode: "number",
    }),
    kodeJenisPemeriksaan: bigint("kode_jenis_pemeriksaan", { mode: "number" }),
    tahunPkpt: integer("tahun_pkpt"),
    tanggalEntry: date("tanggal_entry"),
    tanggalPenggabungan: date("tanggal_penggabungan"),
    nomorArsip: text("nomor_arsip"),
    kodeJenisAnggaran: integer("kode_jenis_anggaran"),
    nilaiAnggaranObrik: numeric("nilai_anggaran_obrik", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    realisasiAnggaranObrik: numeric("realisasi_anggaran_obrik", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    anggaranObrikYgDiaudit: numeric("anggaran_obrik_yg_diaudit", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    jumlahKejadianTp: bigint("jumlah_kejadian_tp", { mode: "number" }).default(
      0,
    ),
    nilaiRpTp: numeric("nilai_rp_tp", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    jumlahKejadianTpl: bigint("jumlah_kejadian_tpl", {
      mode: "number",
    }).default(0),
    nilaiRpTpl: numeric("nilai_rp_tpl", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    jumlahKejadianTpb: bigint("jumlah_kejadian_tpb", {
      mode: "number",
    }).default(0),
    nilaiRpTpb: numeric("nilai_rp_tpb", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    statusLhp: integer("status_lhp"),
    userId: text("user_id"),
    tanggalUpdateUserId: timestamp("tanggal_update_user_id"),
    tanggalKoreksi: date("tanggal_koreksi"),
    nipPenanggungJawabObrik: text("nip_penanggung_jawab_obrik"),
    namaPenanggungJawabObrik: text("nama_penanggung_jawab_obrik"),
    kodeJenisLembagaKord: bigint("kode_jenis_lembaga_kord", { mode: "number" }),
    kodeMenkoKord: bigint("kode_menko_kord", { mode: "number" }),
    kodeDepartemenLpndPemdaKor: bigint("kode_departemen_lpnd_pemda_kor", {
      mode: "number",
    }),
    userIdInsert: text("user_id_insert"),
    jumlahKejadianPotensiKerugi: bigint("jumlah_kejadian_potensi_kerugi", {
      mode: "number",
    }).default(0),
    nilaiRpPotensiKerugian: numeric("nilai_rp_potensi_kerugian", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    pathLhp: text("path_lhp"),
    jumlahTemuan: integer("jumlah_temuan").default(0).notNull(),
    jumlahTemuanSelesai: integer("jumlah_temuan_selesai").default(0).notNull(),
    jumlahRekomendasi: integer("jumlah_rekomendasi").default(0).notNull(),
    jumlahRekomendasiSelesai: integer("jumlah_rekomendasi_selesai")
      .default(0)
      .notNull(),
    totalNilaiRekomendasi: numeric("total_nilai_rekomendasi", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    saldoKeuangan: numeric("saldo_keuangan", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    status: integer().default(1).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_lhp_deleted_at")
      .using("btree", table.deletedAt.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_lhp_jenis_obrik")
      .using("btree", table.kodeJenisObrik.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_lhp_provinsi")
      .using("btree", table.kodeProvinsi.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_lhp_status")
      .using("btree", table.status.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_lhp_tahun_pkpt")
      .using("btree", table.tahunPkpt.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    uniqueIndex("uq_lhp_nomor_lhp_active")
      .using("btree", table.nomorLhp.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
  ],
);

export const penyebab = pgTable(
  "penyebab",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    temuanId: bigint("temuan_id", { mode: "number" }).notNull(),
    nomorSebab: integer("nomor_sebab").notNull(),
    kodeGroupSebab: integer("kode_group_sebab"),
    kodeSebab: integer("kode_sebab"),
    memoSebab: text("memo_sebab"),
    statusSebab: integer("status_sebab"),
    isAutoGenerated: integer("is_auto_generated").default(0).notNull(),
    tanggalKoreksi: date("tanggal_koreksi"),
    userId: text("user_id"),
    tanggalUpdateUserId: timestamp("tanggal_update_user_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    foreignKey({
      columns: [table.temuanId],
      foreignColumns: [temuan.id],
      name: "fk_penyebab_temuan",
    }).onDelete("cascade"),
    index("idx_penyebab_deleted_at")
      .using("btree", table.deletedAt.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_penyebab_temuan")
      .using("btree", table.temuanId.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    uniqueIndex("uq_penyebab_temuan_no_active")
      .using(
        "btree",
        table.temuanId.asc().nullsLast(),
        table.nomorSebab.asc().nullsLast(),
      )
      .where(sql`(deleted_at IS NULL)`),
    unique("uq_penyebab_id_temuan").on(table.id, table.temuanId),
  ],
);

export const refKodeGroupJenisObrik = pgTable("ref_kode_group_jenis_obrik", {
  kodeGroupJenisObrik: integer("kode_group_jenis_obrik").primaryKey(),
  namaGroupJenisObrik: text("nama_group_jenis_obrik").notNull(),
});

export const refKodeGroupTemuan = pgTable("ref_kode_group_temuan", {
  kodeGroupTemuan: integer("kode_group_temuan").primaryKey(),
  namaKodeGroupTemuan: text("nama_kode_group_temuan").notNull(),
});

export const refKodeGroupTindaklanjut = pgTable("ref_kode_group_tindaklanjut", {
  kodeGroupTindaklanjut: integer("kode_group_tindaklanjut").primaryKey(),
  namaKodeGroupTindaklanjut: text("nama_kode_group_tindaklanjut").notNull(),
});

export const refKodeJenisObrik = pgTable(
  "ref_kode_jenis_obrik",
  {
    kodeJenisObrik: integer("kode_jenis_obrik").primaryKey(),
    kodeGroupJenisObrik: integer("kode_group_jenis_obrik").notNull(),
    namaKodeJenisObrik: text("nama_kode_jenis_obrik").notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.kodeGroupJenisObrik],
      foreignColumns: [refKodeGroupJenisObrik.kodeGroupJenisObrik],
      name: "fk_ref_obrik_group",
    }),
    index("idx_ref_kd_obrik_grp").using(
      "btree",
      table.kodeGroupJenisObrik.asc().nullsLast(),
    ),
  ],
);

export const refKodeProvinsi = pgTable("ref_kode_provinsi", {
  kodeProvinsi: integer("kode_provinsi").primaryKey(),
  namaProvinsi: text("nama_provinsi").notNull(),
});

export const refKodeTemuan = pgTable(
  "ref_kode_temuan",
  {
    kodeTemuan: integer("kode_temuan").primaryKey(),
    kodeGroupTemuan: integer("kode_group_temuan").notNull(),
    namaKodeTemuan: text("nama_kode_temuan").notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.kodeGroupTemuan],
      foreignColumns: [refKodeGroupTemuan.kodeGroupTemuan],
      name: "fk_ref_temuan_group",
    }),
    index("idx_ref_kd_tem_grp").using(
      "btree",
      table.kodeGroupTemuan.asc().nullsLast(),
    ),
  ],
);

export const refKodeTindaklanjut = pgTable(
  "ref_kode_tindaklanjut",
  {
    kodeTindaklanjut: integer("kode_tindaklanjut").primaryKey(),
    kodeGroupTindaklanjut: integer("kode_group_tindaklanjut").notNull(),
    namaKodeTindaklanjut: text("nama_kode_tindaklanjut").notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.kodeGroupTindaklanjut],
      foreignColumns: [refKodeGroupTindaklanjut.kodeGroupTindaklanjut],
      name: "fk_ref_tl_group",
    }),
    index("idx_ref_kd_tl_grp").using(
      "btree",
      table.kodeGroupTindaklanjut.asc().nullsLast(),
    ),
  ],
);

export const rekomendasi = pgTable(
  "rekomendasi",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    penyebabId: bigint("penyebab_id", { mode: "number" }).notNull(),
    temuanId: bigint("temuan_id", { mode: "number" }).notNull(),
    nomorRekomendasi: integer("nomor_rekomendasi").notNull(),
    kodeGroupRekomendasi: integer("kode_group_rekomendasi"),
    kodeRekomendasi: integer("kode_rekomendasi"),
    nilaiRpRekomendasi: numeric("nilai_rp_rekomendasi", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    memoRekomendasi: text("memo_rekomendasi"),
    statusRekomendasiLegacy: integer("status_rekomendasi_legacy"),
    tanggalKoreksi: date("tanggal_koreksi"),
    userId: text("user_id"),
    tanggalUpdateUserId: timestamp("tanggal_update_user_id"),
    statusRekomendasi: integer("status_rekomendasi").default(1).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    foreignKey({
      columns: [table.penyebabId, table.temuanId],
      foreignColumns: [penyebab.id, penyebab.temuanId],
      name: "fk_rek_penyebab_komposit",
    }).onDelete("cascade"),
    index("idx_rek_deleted_at")
      .using("btree", table.deletedAt.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_rek_penyebab")
      .using("btree", table.penyebabId.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_rek_status")
      .using("btree", table.statusRekomendasi.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_rek_temuan")
      .using("btree", table.temuanId.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    uniqueIndex("uq_rekom_penyebab_no_active")
      .using(
        "btree",
        table.penyebabId.asc().nullsLast(),
        table.nomorRekomendasi.asc().nullsLast(),
      )
      .where(sql`(deleted_at IS NULL)`),
    unique("uq_rekom_id_penyebab_temuan").on(
      table.id,
      table.penyebabId,
      table.temuanId,
    ),
  ],
);

export const temuan = pgTable(
  "temuan",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    lhpId: bigint("lhp_id", { mode: "number" }).notNull(),
    nomorTemuan: integer("nomor_temuan").notNull(),
    kodeGroupTemuan: integer("kode_group_temuan"),
    kodeTemuan: integer("kode_temuan"),
    nilaiRpTemuan: numeric("nilai_rp_temuan", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    memoTemuan: text("memo_temuan"),
    statusTemuanLegacy: integer("status_temuan_legacy"),
    jumlahSebab: integer("jumlah_sebab").default(0),
    nilaiRpRekomendasi: numeric("nilai_rp_rekomendasi", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    nilaiRpTindaklanjut: numeric("nilai_rp_tindaklanjut", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    tanggalKoreksi: date("tanggal_koreksi"),
    userId: text("user_id"),
    tanggalUpdateUserId: timestamp("tanggal_update_user_id"),
    tanggalEntry: date("tanggal_entry"),
    tahunAnggaran: integer("tahun_anggaran"),
    kodeJenisAnggaran: integer("kode_jenis_anggaran"),
    nilaiAnggaranObrik: numeric("nilai_anggaran_obrik", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    realisasiAnggaranObrik: numeric("realisasi_anggaran_obrik", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    anggaranObrikYgDiaudit: numeric("anggaran_obrik_yg_diaudit", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    nilaiRpPotensiKerugian: numeric("nilai_rp_potensi_kerugian", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    statusTemuan: integer("status_temuan").default(1).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    foreignKey({
      columns: [table.lhpId],
      foreignColumns: [dataUmumLhp.id],
      name: "fk_temuan_lhp",
    }).onDelete("cascade"),
    index("idx_temuan_deleted_at")
      .using("btree", table.deletedAt.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_temuan_kode")
      .using("btree", table.kodeTemuan.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_temuan_lhp")
      .using("btree", table.lhpId.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_temuan_status")
      .using("btree", table.statusTemuan.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    uniqueIndex("uq_temuan_lhp_no_active")
      .using(
        "btree",
        table.lhpId.asc().nullsLast(),
        table.nomorTemuan.asc().nullsLast(),
      )
      .where(sql`(deleted_at IS NULL)`),
  ],
);

export const tindaklanjut = pgTable(
  "tindaklanjut",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    rekomendasiId: bigint("rekomendasi_id", { mode: "number" }).notNull(),
    penyebabId: bigint("penyebab_id", { mode: "number" }).notNull(),
    temuanId: bigint("temuan_id", { mode: "number" }).notNull(),
    nomorTindaklanjut: integer("nomor_tindaklanjut").notNull(),
    kodeGroupTindaklanjut: integer("kode_group_tindaklanjut"),
    kodeTindaklanjut: integer("kode_tindaklanjut"),
    nilaiRpTindaklanjut: numeric("nilai_rp_tindaklanjut", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    totalNilaiRpTindaklanjut: numeric("total_nilai_rp_tindaklanjut", {
      mode: "number",
      precision: 18,
      scale: 2,
    })
      .default(0.0)
      .notNull(),
    buktiTptd: text("bukti_tptd"),
    memoTindaklanjut: text("memo_tindaklanjut"),
    kodeStatusTindaklanjut: integer("kode_status_tindaklanjut"),
    tanggalTindaklanjut: date("tanggal_tindaklanjut"),
    tanggalLaporan: date("tanggal_laporan"),
    userId: text("user_id"),
    userIdInsert: text("user_id_insert"),
    nomorBuktiSsbp: text("nomor_bukti_ssbp"),
    tanggalSsbp: date("tanggal_ssbp"),
    pathSsbp: text("path_ssbp"),
    nomorValidasiBank: text("nomor_validasi_bank"),
    tanggalValidasiBank: date("tanggal_validasi_bank"),
    pathValidasiBank: text("path_validasi_bank"),
    nomorBuktiKppn: text("nomor_bukti_kppn"),
    tanggalBuktiKppn: date("tanggal_bukti_kppn"),
    pathBuktiKppn: text("path_bukti_kppn"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    foreignKey({
      columns: [table.rekomendasiId, table.penyebabId, table.temuanId],
      foreignColumns: [
        rekomendasi.id,
        rekomendasi.penyebabId,
        rekomendasi.temuanId,
      ],
      name: "fk_tl_rekomendasi_komposit",
    }).onDelete("cascade"),
    index("idx_tl_deleted_at")
      .using("btree", table.deletedAt.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_tl_kode")
      .using("btree", table.kodeTindaklanjut.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_tl_rekomendasi")
      .using("btree", table.rekomendasiId.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    index("idx_tl_temuan")
      .using("btree", table.temuanId.asc().nullsLast())
      .where(sql`(deleted_at IS NULL)`),
    uniqueIndex("uq_tl_rekom_no_active")
      .using(
        "btree",
        table.rekomendasiId.asc().nullsLast(),
        table.nomorTindaklanjut.asc().nullsLast(),
      )
      .where(sql`(deleted_at IS NULL)`),
  ],
);
export const vAuditDataAnomali = pgView("v_audit_data_anomali", {
  jenisCatatan: text("jenis_catatan"),
  nomorLhp: text("nomor_lhp"),
  nomorTemuan: integer("nomor_temuan"),
  nomorSebab: integer("nomor_sebab"),
  nomorRekomendasi: integer("nomor_rekomendasi"),
  keterangan: text(),
  statusLegacy: integer("status_legacy"),
  statusBaru: integer("status_baru"),
}).as(
  sql`SELECT 'PENYEBAB_AUTO_HEALED'::text AS jenis_catatan, l.nomor_lhp, t.nomor_temuan, p.nomor_sebab, NULL::integer AS nomor_rekomendasi, p.memo_sebab AS keterangan, NULL::integer AS status_legacy, p.status_sebab AS status_baru FROM penyebab p JOIN temuan t ON p.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE p.deleted_at IS NULL AND p.is_auto_generated = 1 UNION ALL SELECT 'SELISIH_STATUS_REKOMENDASI'::text AS jenis_catatan, l.nomor_lhp, t.nomor_temuan, p.nomor_sebab, r.nomor_rekomendasi, r.memo_rekomendasi AS keterangan, r.status_rekomendasi_legacy AS status_legacy, r.status_rekomendasi AS status_baru FROM rekomendasi r JOIN penyebab p ON r.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON r.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE r.deleted_at IS NULL AND r.status_rekomendasi_legacy IS NOT NULL AND r.status_rekomendasi_legacy <> r.status_rekomendasi`,
);

export const vRekapLhpDashboard = pgView("v_rekap_lhp_dashboard", {
  lhpId: bigint("lhp_id", { mode: "number" }),
  nomorLhp: text("nomor_lhp"),
  tanggalLhp: date("tanggal_lhp"),
  nomorSuratTugas: text("nomor_surat_tugas"),
  tahunPkpt: integer("tahun_pkpt"),
  tahunAnggaranObrik: integer("tahun_anggaran_obrik"),
  kodeObrik: text("kode_obrik"),
  namaObrik: text("nama_obrik"),
  kodeProvinsi: bigint("kode_provinsi", { mode: "number" }),
  namaProvinsi: text("nama_provinsi"),
  kodeGroupJenisObrik: bigint("kode_group_jenis_obrik", { mode: "number" }),
  namaGroupJenisObrik: text("nama_group_jenis_obrik"),
  kodeJenisObrik: bigint("kode_jenis_obrik", { mode: "number" }),
  namaKodeJenisObrik: text("nama_kode_jenis_obrik"),
  jumlahTemuan: integer("jumlah_temuan"),
  jumlahTemuanSelesai: integer("jumlah_temuan_selesai"),
  jumlahRekomendasi: integer("jumlah_rekomendasi"),
  jumlahRekomendasiSelesai: integer("jumlah_rekomendasi_selesai"),
  persenRekomendasiSelesai: numeric("persen_rekomendasi_selesai"),
  totalNilaiRekomendasi: numeric("total_nilai_rekomendasi", {
    precision: 18,
    scale: 2,
  }),
  saldoKeuangan: numeric("saldo_keuangan", { precision: 18, scale: 2 }),
  totalTlDisetujui: numeric("total_tl_disetujui"),
  status: integer(),
}).as(
  sql`SELECT l.id AS lhp_id, l.nomor_lhp, l.tanggal_lhp, l.nomor_surat_tugas, l.tahun_pkpt, l.tahun_anggaran_obrik, l.kode_obrik, l.nama_obrik, l.kode_provinsi, p.nama_provinsi, l.kode_group_jenis_obrik, gjo.nama_group_jenis_obrik, l.kode_jenis_obrik, jo.nama_kode_jenis_obrik, l.jumlah_temuan, l.jumlah_temuan_selesai, l.jumlah_rekomendasi, l.jumlah_rekomendasi_selesai, CASE WHEN l.jumlah_rekomendasi > 0 THEN round(l.jumlah_rekomendasi_selesai::numeric * 100.0 / l.jumlah_rekomendasi::numeric, 2) ELSE 100.00 END AS persen_rekomendasi_selesai, l.total_nilai_rekomendasi, l.saldo_keuangan, l.total_nilai_rekomendasi - l.saldo_keuangan AS total_tl_disetujui, l.status FROM data_umum_lhp l LEFT JOIN ref_kode_provinsi p ON l.kode_provinsi = p.kode_provinsi LEFT JOIN ref_kode_group_jenis_obrik gjo ON l.kode_group_jenis_obrik = gjo.kode_group_jenis_obrik LEFT JOIN ref_kode_jenis_obrik jo ON l.kode_jenis_obrik = jo.kode_jenis_obrik WHERE l.deleted_at IS NULL`,
);

export const vRekomendasiLengkap = pgView("v_rekomendasi_lengkap", {
  id: bigint({ mode: "number" }),
  penyebabId: bigint("penyebab_id", { mode: "number" }),
  temuanId: bigint("temuan_id", { mode: "number" }),
  nomorRekomendasi: integer("nomor_rekomendasi"),
  kodeGroupRekomendasi: integer("kode_group_rekomendasi"),
  kodeRekomendasi: integer("kode_rekomendasi"),
  nilaiRpRekomendasi: numeric("nilai_rp_rekomendasi", {
    precision: 18,
    scale: 2,
  }),
  memoRekomendasi: text("memo_rekomendasi"),
  statusRekomendasiLegacy: integer("status_rekomendasi_legacy"),
  tanggalKoreksi: date("tanggal_koreksi"),
  userId: text("user_id"),
  tanggalUpdateUserId: timestamp("tanggal_update_user_id"),
  statusRekomendasi: integer("status_rekomendasi"),
  createdAt: timestamp("created_at", { withTimezone: true }),
  updatedAt: timestamp("updated_at", { withTimezone: true }),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  nomorSebab: integer("nomor_sebab"),
  kodeSebab: integer("kode_sebab"),
  memoSebab: text("memo_sebab"),
  lhpId: bigint("lhp_id", { mode: "number" }),
  nomorTemuan: integer("nomor_temuan"),
  kodeTemuan: integer("kode_temuan"),
  nilaiRpTemuan: numeric("nilai_rp_temuan", { precision: 18, scale: 2 }),
  memoTemuan: text("memo_temuan"),
  nomorLhp: text("nomor_lhp"),
  tanggalLhp: date("tanggal_lhp"),
  namaObrik: text("nama_obrik"),
  tahunPkpt: integer("tahun_pkpt"),
}).as(
  sql`SELECT r.id, r.penyebab_id, r.temuan_id, r.nomor_rekomendasi, r.kode_group_rekomendasi, r.kode_rekomendasi, r.nilai_rp_rekomendasi, r.memo_rekomendasi, r.status_rekomendasi_legacy, r.tanggal_koreksi, r.user_id, r.tanggal_update_user_id, r.status_rekomendasi, r.created_at, r.updated_at, r.deleted_at, p.nomor_sebab, p.kode_sebab, p.memo_sebab, t.lhp_id, t.nomor_temuan, t.kode_temuan, t.nilai_rp_temuan, t.memo_temuan, l.nomor_lhp, l.tanggal_lhp, l.nama_obrik, l.tahun_pkpt FROM rekomendasi r JOIN penyebab p ON r.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON r.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE r.deleted_at IS NULL`,
);

export const vSaldoRekomendasiAktif = pgView("v_saldo_rekomendasi_aktif", {
  rekomendasiId: bigint("rekomendasi_id", { mode: "number" }),
  lhpId: bigint("lhp_id", { mode: "number" }),
  nomorLhp: text("nomor_lhp"),
  tanggalLhp: date("tanggal_lhp"),
  tahunPkpt: integer("tahun_pkpt"),
  kodeObrik: text("kode_obrik"),
  namaObrik: text("nama_obrik"),
  namaPenanggungJawabObrik: text("nama_penanggung_jawab_obrik"),
  nomorTemuan: integer("nomor_temuan"),
  nomorSebab: integer("nomor_sebab"),
  nomorRekomendasi: integer("nomor_rekomendasi"),
  memoRekomendasi: text("memo_rekomendasi"),
  statusRekomendasi: integer("status_rekomendasi"),
  nilaiRpRekomendasi: numeric("nilai_rp_rekomendasi", {
    precision: 18,
    scale: 2,
  }),
  nilaiTlMasuk: numeric("nilai_tl_masuk"),
  sisaSaldo: numeric("sisa_saldo"),
  jumlahKaliTl: bigint("jumlah_kali_tl", { mode: "number" }),
  tanggalTlTerakhir: date("tanggal_tl_terakhir"),
}).as(
  sql`SELECT r.id AS rekomendasi_id, l.id AS lhp_id, l.nomor_lhp, l.tanggal_lhp, l.tahun_pkpt, l.kode_obrik, l.nama_obrik, l.nama_penanggung_jawab_obrik, t.nomor_temuan, p.nomor_sebab, r.nomor_rekomendasi, r.memo_rekomendasi, r.status_rekomendasi, r.nilai_rp_rekomendasi, COALESCE(sum(tl.nilai_rp_tindaklanjut), 0.00) AS nilai_tl_masuk, GREATEST(0.00, r.nilai_rp_rekomendasi - COALESCE(sum(tl.nilai_rp_tindaklanjut), 0.00)) AS sisa_saldo, count(tl.id) AS jumlah_kali_tl, max(tl.tanggal_tindaklanjut) AS tanggal_tl_terakhir FROM rekomendasi r JOIN penyebab p ON r.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON r.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL LEFT JOIN tindaklanjut tl ON tl.rekomendasi_id = r.id AND tl.deleted_at IS NULL WHERE r.deleted_at IS NULL AND (r.status_rekomendasi = ANY (ARRAY[1, 2])) GROUP BY r.id, l.id, l.nomor_lhp, l.tanggal_lhp, l.tahun_pkpt, l.kode_obrik, l.nama_obrik, l.nama_penanggung_jawab_obrik, t.nomor_temuan, p.nomor_sebab, r.nomor_rekomendasi, r.memo_rekomendasi, r.status_rekomendasi, r.nilai_rp_rekomendasi`,
);

export const vStatistikPerTahunPkpt = pgView("v_statistik_per_tahun_pkpt", {
  tahunPkpt: integer("tahun_pkpt"),
  totalLhp: bigint("total_lhp", { mode: "number" }),
  lhpSelesai: bigint("lhp_selesai", { mode: "number" }),
  lhpProses: bigint("lhp_proses", { mode: "number" }),
  lhpBelum: bigint("lhp_belum", { mode: "number" }),
  totalTemuan: bigint("total_temuan", { mode: "number" }),
  totalTemuanSelesai: bigint("total_temuan_selesai", { mode: "number" }),
  totalRekomendasi: bigint("total_rekomendasi", { mode: "number" }),
  totalRekomendasiSelesai: bigint("total_rekomendasi_selesai", {
    mode: "number",
  }),
  totalNilaiRekomendasi: numeric("total_nilai_rekomendasi"),
  totalSaldoKeuangan: numeric("total_saldo_keuangan"),
}).as(
  sql`SELECT COALESCE(tahun_pkpt, 0) AS tahun_pkpt, count(id) AS total_lhp, sum( CASE WHEN status = 3 THEN 1 ELSE 0 END) AS lhp_selesai, sum( CASE WHEN status = 2 THEN 1 ELSE 0 END) AS lhp_proses, sum( CASE WHEN status = 1 THEN 1 ELSE 0 END) AS lhp_belum, sum(jumlah_temuan) AS total_temuan, sum(jumlah_temuan_selesai) AS total_temuan_selesai, sum(jumlah_rekomendasi) AS total_rekomendasi, sum(jumlah_rekomendasi_selesai) AS total_rekomendasi_selesai, COALESCE(sum(total_nilai_rekomendasi), 0.00) AS total_nilai_rekomendasi, COALESCE(sum(saldo_keuangan), 0.00) AS total_saldo_keuangan FROM data_umum_lhp WHERE deleted_at IS NULL GROUP BY (COALESCE(tahun_pkpt, 0)) ORDER BY (COALESCE(tahun_pkpt, 0)) DESC`,
);

export const vTemuanLengkap = pgView("v_temuan_lengkap", {
  temuanId: bigint("temuan_id", { mode: "number" }),
  nomorTemuan: integer("nomor_temuan"),
  kodeGroupTemuan: integer("kode_group_temuan"),
  namaKodeGroupTemuan: text("nama_kode_group_temuan"),
  kodeTemuan: integer("kode_temuan"),
  namaKodeTemuan: text("nama_kode_temuan"),
  nilaiRpTemuan: numeric("nilai_rp_temuan", { precision: 18, scale: 2 }),
  memoTemuan: text("memo_temuan"),
  statusTemuan: integer("status_temuan"),
  jumlahSebab: integer("jumlah_sebab"),
  lhpId: bigint("lhp_id", { mode: "number" }),
  nomorLhp: text("nomor_lhp"),
  tanggalLhp: date("tanggal_lhp"),
  tahunPkpt: integer("tahun_pkpt"),
  kodeObrik: text("kode_obrik"),
  namaObrik: text("nama_obrik"),
  kodeProvinsi: bigint("kode_provinsi", { mode: "number" }),
  namaProvinsi: text("nama_provinsi"),
  kodeJenisObrik: bigint("kode_jenis_obrik", { mode: "number" }),
  namaKodeJenisObrik: text("nama_kode_jenis_obrik"),
}).as(
  sql`SELECT t.id AS temuan_id, t.nomor_temuan, t.kode_group_temuan, gt.nama_kode_group_temuan, t.kode_temuan, kt.nama_kode_temuan, t.nilai_rp_temuan, t.memo_temuan, t.status_temuan, t.jumlah_sebab, l.id AS lhp_id, l.nomor_lhp, l.tanggal_lhp, l.tahun_pkpt, l.kode_obrik, l.nama_obrik, l.kode_provinsi, p.nama_provinsi, l.kode_jenis_obrik, jo.nama_kode_jenis_obrik FROM temuan t JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL LEFT JOIN ref_kode_group_temuan gt ON t.kode_group_temuan = gt.kode_group_temuan LEFT JOIN ref_kode_temuan kt ON t.kode_temuan = kt.kode_temuan LEFT JOIN ref_kode_provinsi p ON l.kode_provinsi = p.kode_provinsi LEFT JOIN ref_kode_jenis_obrik jo ON l.kode_jenis_obrik = jo.kode_jenis_obrik WHERE t.deleted_at IS NULL`,
);

export const vTindaklanjutLengkap = pgView("v_tindaklanjut_lengkap", {
  id: bigint({ mode: "number" }),
  rekomendasiId: bigint("rekomendasi_id", { mode: "number" }),
  penyebabId: bigint("penyebab_id", { mode: "number" }),
  temuanId: bigint("temuan_id", { mode: "number" }),
  nomorTindaklanjut: integer("nomor_tindaklanjut"),
  kodeGroupTindaklanjut: integer("kode_group_tindaklanjut"),
  kodeTindaklanjut: integer("kode_tindaklanjut"),
  nilaiRpTindaklanjut: numeric("nilai_rp_tindaklanjut", {
    precision: 18,
    scale: 2,
  }),
  totalNilaiRpTindaklanjut: numeric("total_nilai_rp_tindaklanjut", {
    precision: 18,
    scale: 2,
  }),
  buktiTptd: text("bukti_tptd"),
  memoTindaklanjut: text("memo_tindaklanjut"),
  kodeStatusTindaklanjut: integer("kode_status_tindaklanjut"),
  tanggalTindaklanjut: date("tanggal_tindaklanjut"),
  tanggalLaporan: date("tanggal_laporan"),
  userId: text("user_id"),
  userIdInsert: text("user_id_insert"),
  nomorBuktiSsbp: text("nomor_bukti_ssbp"),
  tanggalSsbp: date("tanggal_ssbp"),
  pathSsbp: text("path_ssbp"),
  nomorValidasiBank: text("nomor_validasi_bank"),
  tanggalValidasiBank: date("tanggal_validasi_bank"),
  pathValidasiBank: text("path_validasi_bank"),
  nomorBuktiKppn: text("nomor_bukti_kppn"),
  tanggalBuktiKppn: date("tanggal_bukti_kppn"),
  pathBuktiKppn: text("path_bukti_kppn"),
  createdAt: timestamp("created_at", { withTimezone: true }),
  updatedAt: timestamp("updated_at", { withTimezone: true }),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  nomorRekomendasi: integer("nomor_rekomendasi"),
  nilaiRpRekomendasi: numeric("nilai_rp_rekomendasi", {
    precision: 18,
    scale: 2,
  }),
  statusRekomendasi: integer("status_rekomendasi"),
  nomorSebab: integer("nomor_sebab"),
  memoSebab: text("memo_sebab"),
  lhpId: bigint("lhp_id", { mode: "number" }),
  nomorTemuan: integer("nomor_temuan"),
  nomorLhp: text("nomor_lhp"),
  tanggalLhp: date("tanggal_lhp"),
  namaObrik: text("nama_obrik"),
  tahunPkpt: integer("tahun_pkpt"),
}).as(
  sql`SELECT tl.id, tl.rekomendasi_id, tl.penyebab_id, tl.temuan_id, tl.nomor_tindaklanjut, tl.kode_group_tindaklanjut, tl.kode_tindaklanjut, tl.nilai_rp_tindaklanjut, tl.total_nilai_rp_tindaklanjut, tl.bukti_tptd, tl.memo_tindaklanjut, tl.kode_status_tindaklanjut, tl.tanggal_tindaklanjut, tl.tanggal_laporan, tl.user_id, tl.user_id_insert, tl.nomor_bukti_ssbp, tl.tanggal_ssbp, tl.path_ssbp, tl.nomor_validasi_bank, tl.tanggal_validasi_bank, tl.path_validasi_bank, tl.nomor_bukti_kppn, tl.tanggal_bukti_kppn, tl.path_bukti_kppn, tl.created_at, tl.updated_at, tl.deleted_at, r.nomor_rekomendasi, r.nilai_rp_rekomendasi, r.status_rekomendasi, p.nomor_sebab, p.memo_sebab, t.lhp_id, t.nomor_temuan, l.nomor_lhp, l.tanggal_lhp, l.nama_obrik, l.tahun_pkpt FROM tindaklanjut tl JOIN rekomendasi r ON tl.rekomendasi_id = r.id AND r.deleted_at IS NULL JOIN penyebab p ON tl.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON tl.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE tl.deleted_at IS NULL`,
);
