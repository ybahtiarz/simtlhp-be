import {
  mysqlTable,
  mysqlSchema,
  AnyMySqlColumn,
  index,
  unique,
  varchar,
  date,
  int,
  decimal,
  datetime,
  timestamp,
  foreignKey,
  text,
  bigint,
  tinyint,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const dataUmumLhp = mysqlTable(
  "data_umum_lhp",
  {
    id: bigint({ mode: "number" }).autoincrement().primaryKey().notNull(),
    nomorLhp: varchar("nomor_lhp", { length: 100 }).notNull(),
    tanggalLhp: date("tanggal_lhp", { mode: "string" }),
    nomorSuratTugas: varchar("nomor_surat_tugas", { length: 100 }),
    tanggalSuratTugas: date("tanggal_surat_tugas", { mode: "string" }),
    tahunAnggaranObrik: int("tahun_anggaran_obrik").default(0),
    kodeObrik: varchar("kode_obrik", { length: 50 }),
    namaObrik: varchar("nama_obrik", { length: 255 }),
    nilaiObrik: decimal("nilai_obrik", { precision: 18, scale: 2 }).default(
      "0.00",
    ),
    nomorLoan: varchar("nomor_loan", { length: 100 }),
    kodeUnitPemeriksa: int("kode_unit_pemeriksa").default(0),
    kodeWasnal: int("kode_wasnal").default(0),
    kodeProvinsi: int("kode_provinsi").default(0),
    kodeKabupatenKota: varchar("kode_kabupaten_kota", { length: 20 }),
    kodeKecamatan: varchar("kode_kecamatan", { length: 20 }),
    kodeJenisLembaga: int("kode_jenis_lembaga").default(0),
    kodeMenko: int("kode_menko").default(0),
    kodeDepartemenLpndPemda: bigint("kode_departemen_lpnd_pemda", {
      mode: "number",
    }).default(0),
    kodeGroupJenisObrik: int("kode_group_jenis_obrik").default(0),
    kodeJenisObrik: int("kode_jenis_obrik").default(0),
    kodeGroupJenisPemeriksaan: int("kode_group_jenis_pemeriksaan").default(0),
    kodeJenisPemeriksaan: int("kode_jenis_pemeriksaan").default(0),
    tahunPkpt: int("tahun_pkpt").default(0),
    tanggalEntry: date("tanggal_entry", { mode: "string" }),
    tanggalPenggabungan: date("tanggal_penggabungan", { mode: "string" }),
    nomorArsip: varchar("nomor_arsip", { length: 100 }),
    kodeJenisAnggaran: int("kode_jenis_anggaran").default(0),
    nilaiAnggaranObrik: decimal("nilai_anggaran_obrik", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    realisasiAnggaranObrik: decimal("realisasi_anggaran_obrik", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    anggaranObrikYgDiaudit: decimal("anggaran_obrik_yg_diaudit", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    jumlahKejadianTp: int("jumlah_kejadian_tp").default(0),
    nilaiRpTp: decimal("nilai_rp_tp", { precision: 18, scale: 2 }).default(
      "0.00",
    ),
    jumlahKejadianTpl: int("jumlah_kejadian_tpl").default(0),
    nilaiRpTpl: decimal("nilai_rp_tpl", { precision: 18, scale: 2 }).default(
      "0.00",
    ),
    jumlahKejadianTpb: int("jumlah_kejadian_tpb").default(0),
    nilaiRpTpb: decimal("nilai_rp_tpb", { precision: 18, scale: 2 }).default(
      "0.00",
    ),
    statusLhp: int("status_lhp").default(0),
    userId: varchar("user_id", { length: 50 }),
    tanggalUpdateUserId: datetime("tanggal_update_user_id", { mode: "string" }),
    tanggalKoreksi: date("tanggal_koreksi", { mode: "string" }),
    nipPenanggungJawabObrik: varchar("nip_penanggung_jawab_obrik", {
      length: 50,
    }),
    namaPenanggungJawabObrik: varchar("nama_penanggung_jawab_obrik", {
      length: 255,
    }),
    kodeJenisLembagaKord: int("kode_jenis_lembaga_kord").default(0),
    kodeMenkoKord: int("kode_menko_kord").default(0),
    kodeDepartemenLpndPemdaKor: bigint("kode_departemen_lpnd_pemda_kor", {
      mode: "number",
    }).default(0),
    userIdInsert: varchar("user_id_insert", { length: 50 }),
    jumlahKejadianPotensiKerugi: int("jumlah_kejadian_potensi_kerugi").default(
      0,
    ),
    nilaiRpPotensiKerugian: decimal("nilai_rp_potensi_kerugian", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    pathLhp: varchar("path_lhp", { length: 255 }),
    jumlahTemuan: int("jumlah_temuan").default(0).notNull(),
    jumlahTemuanSelesai: int("jumlah_temuan_selesai").default(0).notNull(),
    jumlahRekomendasi: int("jumlah_rekomendasi").default(0).notNull(),
    jumlahRekomendasiSelesai: int("jumlah_rekomendasi_selesai")
      .default(0)
      .notNull(),
    totalNilaiRekomendasi: decimal("total_nilai_rekomendasi", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    saldoKeuangan: decimal("saldo_keuangan", { precision: 18, scale: 2 })
      .default("0.00")
      .notNull(),
    status: tinyint().default(1).notNull(),
    createdAt: timestamp("created_at", { mode: "string" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "string" }).defaultNow(),
  },
  (table) => [
    index("idx_lhp_tahun_pkpt").on(table.tahunPkpt),
    index("idx_lhp_provinsi").on(table.kodeProvinsi),
    index("idx_lhp_jenis_obrik").on(table.kodeJenisObrik),
    index("idx_lhp_status").on(table.status),
    unique("uq_nomor_lhp").on(table.nomorLhp),
  ],
);

export const penyebab = mysqlTable(
  "penyebab",
  {
    id: bigint({ mode: "number" }).autoincrement().notNull(),
    temuanId: bigint("temuan_id", { mode: "number" })
      .notNull()
      .references(() => temuan.id, {
        onDelete: "cascade",
        onUpdate: "restrict",
      }),
    nomorLhp: varchar("nomor_lhp", { length: 100 }).notNull(),
    nomorTemuan: int("nomor_temuan").notNull(),
    nomorSebab: int("nomor_sebab").notNull(),
    kodeGroupSebab: int("kode_group_sebab").default(0),
    kodeSebab: int("kode_sebab").default(0),
    memoSebab: text("memo_sebab").default("NULL"),
    statusSebab: int("status_sebab").default(0),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalKoreksi: date("tanggal_koreksi", { mode: "string" }).default("NULL"),
    userId: varchar("user_id", { length: 50 }).default("NULL"),
    tanggalUpdateUserId: datetime("tanggal_update_user_id", {
      mode: "string",
    }).default("NULL"),
    createdAt: timestamp("created_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
    updatedAt: timestamp("updated_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
  },
  (table) => [
    index("idx_penyebab_nomor_lhp").on(table.nomorLhp),
    unique("uq_penyebab").on(table.temuanId, table.nomorSebab),
  ],
);

export const refKodeGroupJenisObrik = mysqlTable("ref_kode_group_jenis_obrik", {
  kodeGroupJenisObrik: int("kode_group_jenis_obrik").notNull(),
  namaGroupJenisObrik: varchar("nama_group_jenis_obrik", {
    length: 255,
  }).notNull(),
});

export const refKodeGroupTemuan = mysqlTable("ref_kode_group_temuan", {
  kodeGroupTemuan: int("kode_group_temuan").notNull(),
  namaKodeGroupTemuan: varchar("nama_kode_group_temuan", {
    length: 255,
  }).notNull(),
});

export const refKodeGroupTindaklanjut = mysqlTable(
  "ref_kode_group_tindaklanjut",
  {
    kodeGroupTindaklanjut: int("kode_group_tindaklanjut").notNull(),
    namaKodeGroupTindaklanjut: varchar("nama_kode_group_tindaklanjut", {
      length: 255,
    }).notNull(),
  },
);

export const refKodeJenisObrik = mysqlTable(
  "ref_kode_jenis_obrik",
  {
    kodeJenisObrik: int("kode_jenis_obrik").notNull(),
    kodeGroupJenisObrik: int("kode_group_jenis_obrik").notNull(),
    namaKodeJenisObrik: varchar("nama_kode_jenis_obrik", {
      length: 255,
    }).notNull(),
  },
  (table) => [index("idx_ref_kd_obrik_grp").on(table.kodeGroupJenisObrik)],
);

export const refKodeProvinsi = mysqlTable("ref_kode_provinsi", {
  kodeProvinsi: int("kode_provinsi").notNull(),
  namaProvinsi: varchar("nama_provinsi", { length: 255 }).notNull(),
});

export const refKodeTemuan = mysqlTable(
  "ref_kode_temuan",
  {
    kodeTemuan: int("kode_temuan").notNull(),
    kodeGroupTemuan: int("kode_group_temuan").notNull(),
    namaKodeTemuan: varchar("nama_kode_temuan", { length: 255 }).notNull(),
  },
  (table) => [index("idx_ref_kd_tem_grp").on(table.kodeGroupTemuan)],
);

export const refKodeTindaklanjut = mysqlTable(
  "ref_kode_tindaklanjut",
  {
    kodeTindaklanjut: int("kode_tindaklanjut").notNull(),
    kodeGroupTindaklanjut: int("kode_group_tindaklanjut").notNull(),
    namaKodeTindaklanjut: varchar("nama_kode_tindaklanjut", {
      length: 255,
    }).notNull(),
  },
  (table) => [index("idx_ref_kd_tl_grp").on(table.kodeGroupTindaklanjut)],
);

export const rekomendasi = mysqlTable(
  "rekomendasi",
  {
    id: bigint({ mode: "number" }).autoincrement().notNull(),
    temuanId: bigint("temuan_id", { mode: "number" })
      .notNull()
      .references(() => temuan.id, {
        onDelete: "cascade",
        onUpdate: "restrict",
      }),
    penyebabId: bigint("penyebab_id", { mode: "number" })
      .default(0)
      .references(() => penyebab.id, {
        onDelete: "set null",
        onUpdate: "restrict",
      }),
    nomorLhp: varchar("nomor_lhp", { length: 100 }).notNull(),
    nomorTemuan: int("nomor_temuan").notNull(),
    nomorSebab: int("nomor_sebab").default(0),
    nomorRekomendasi: int("nomor_rekomendasi").notNull(),
    kodeGroupRekomendasi: int("kode_group_rekomendasi").default(0),
    kodeRekomendasi: int("kode_rekomendasi").default(0),
    nilaiRpRekomendasi: decimal("nilai_rp_rekomendasi", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    memoRekomendasi: text("memo_rekomendasi").default("NULL"),
    statusRekomendasiLegacy: int("status_rekomendasi_legacy").default(0),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalKoreksi: date("tanggal_koreksi", { mode: "string" }).default("NULL"),
    userId: varchar("user_id", { length: 50 }).default("NULL"),
    tanggalUpdateUserId: datetime("tanggal_update_user_id", {
      mode: "string",
    }).default("NULL"),
    nilaiRekomendasiAktual: decimal("nilai_rekomendasi_aktual", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    nilaiRpRekomendasiAktual: decimal("nilai_rp_rekomendasi_aktual", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    kodeMataUang: int("kode_mata_uang").default(1),
    kurs: decimal({ precision: 18, scale: 4 }).default("1.0000"),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalKurs: date("tanggal_kurs", { mode: "string" }).default("NULL"),
    statusRekomendasi: tinyint("status_rekomendasi").default(1).notNull(),
    createdAt: timestamp("created_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
    updatedAt: timestamp("updated_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
  },
  (table) => [
    index("idx_rek_temuan").on(table.temuanId),
    index("idx_rek_penyebab").on(table.penyebabId),
    index("idx_rek_nomor_lhp").on(table.nomorLhp),
    index("idx_rek_status").on(table.statusRekomendasi),
    unique("uq_rekomendasi").on(
      table.temuanId,
      table.nomorSebab,
      table.nomorRekomendasi,
    ),
  ],
);

export const temuan = mysqlTable(
  "temuan",
  {
    id: bigint({ mode: "number" }).autoincrement().notNull(),
    lhpId: bigint("lhp_id", { mode: "number" })
      .notNull()
      .references(() => dataUmumLhp.id, {
        onDelete: "cascade",
        onUpdate: "restrict",
      }),
    nomorLhp: varchar("nomor_lhp", { length: 100 }).notNull(),
    nomorTemuan: int("nomor_temuan").notNull(),
    kodeGroupTemuan: int("kode_group_temuan").default(0),
    kodeTemuan: int("kode_temuan").default(0),
    nilaiRpTemuan: decimal("nilai_rp_temuan", { precision: 18, scale: 2 })
      .default("0.00")
      .notNull(),
    memoTemuan: text("memo_temuan").default("NULL"),
    statusTemuanLegacy: int("status_temuan_legacy").default(0),
    jumlahSebab: int("jumlah_sebab").default(0),
    nilaiRpRekomendasi: decimal("nilai_rp_rekomendasi", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    nilaiRpTindaklanjut: decimal("nilai_rp_tindaklanjut", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalKoreksi: date("tanggal_koreksi", { mode: "string" }).default("NULL"),
    userId: varchar("user_id", { length: 50 }).default("NULL"),
    tanggalUpdateUserId: datetime("tanggal_update_user_id", {
      mode: "string",
    }).default("NULL"),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalEntry: date("tanggal_entry", { mode: "string" }).default("NULL"),
    tahunAnggaran: int("tahun_anggaran").default(0),
    kodeJenisAnggaran: int("kode_jenis_anggaran").default(0),
    nilaiAnggaranObrik: decimal("nilai_anggaran_obrik", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    realisasiAnggaranObrik: decimal("realisasi_anggaran_obrik", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    anggaranObrikYgDiaudit: decimal("anggaran_obrik_yg_diaudit", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    nilaiRpPotensiKerugian: decimal("nilai_rp_potensi_kerugian", {
      precision: 18,
      scale: 2,
    }).default("0.00"),
    nilaiTemuanAktual: decimal("nilai_temuan_aktual", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    nilaiRpTemuanAktual: decimal("nilai_rp_temuan_aktual", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    kodeMataUang: int("kode_mata_uang").default(1),
    kurs: decimal({ precision: 18, scale: 4 }).default("1.0000"),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalKurs: date("tanggal_kurs", { mode: "string" }).default("NULL"),
    statusTemuan: tinyint("status_temuan").default(1).notNull(),
    createdAt: timestamp("created_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
    updatedAt: timestamp("updated_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
  },
  (table) => [
    index("idx_temuan_nomor_lhp").on(table.nomorLhp),
    index("idx_temuan_kode").on(table.kodeTemuan),
    index("idx_temuan_status").on(table.statusTemuan),
    unique("uq_temuan").on(table.lhpId, table.nomorTemuan),
  ],
);

export const tindaklanjut = mysqlTable(
  "tindaklanjut",
  {
    id: bigint({ mode: "number" }).autoincrement().notNull(),
    rekomendasiId: bigint("rekomendasi_id", { mode: "number" })
      .notNull()
      .references(() => rekomendasi.id, {
        onDelete: "cascade",
        onUpdate: "restrict",
      }),
    temuanId: bigint("temuan_id", { mode: "number" })
      .notNull()
      .references(() => temuan.id, {
        onDelete: "cascade",
        onUpdate: "restrict",
      }),
    penyebabId: bigint("penyebab_id", { mode: "number" })
      .default(0)
      .references(() => penyebab.id, {
        onDelete: "set null",
        onUpdate: "restrict",
      }),
    nomorLhp: varchar("nomor_lhp", { length: 100 }).notNull(),
    nomorTemuan: int("nomor_temuan").notNull(),
    nomorSebab: int("nomor_sebab").default(0),
    nomorRekomendasi: int("nomor_rekomendasi").notNull(),
    nomorTindaklanjut: int("nomor_tindaklanjut").notNull(),
    kodeGroupTindaklanjut: int("kode_group_tindaklanjut").default(0),
    kodeTindaklanjut: int("kode_tindaklanjut").default(0),
    nilaiRpTindaklanjut: decimal("nilai_rp_tindaklanjut", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    totalNilaiRpTindaklanjut: decimal("total_nilai_rp_tindaklanjut", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    buktiTptd: varchar("bukti_tptd", { length: 255 }).default("NULL"),
    memoTindaklanjut: text("memo_tindaklanjut").default("NULL"),
    kodeStatusTindaklanjut: int("kode_status_tindaklanjut").default(0),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalTindaklanjut: date("tanggal_tindaklanjut", {
      mode: "string",
    }).default("NULL"),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalLaporan: date("tanggal_laporan", { mode: "string" }).default("NULL"),
    userId: varchar("user_id", { length: 50 }).default("NULL"),
    userIdInsert: varchar("user_id_insert", { length: 50 }).default("NULL"),
    nomorBuktiSsbp: varchar("nomor_bukti_ssbp", { length: 100 }).default(
      "NULL",
    ),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalSsbp: date("tanggal_ssbp", { mode: "string" }).default("NULL"),
    pathSsbp: varchar("path_ssbp", { length: 255 }).default("NULL"),
    nomorValidasiBank: varchar("nomor_validasi_bank", { length: 100 }).default(
      "NULL",
    ),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalValidasiBank: date("tanggal_validasi_bank", {
      mode: "string",
    }).default("NULL"),
    pathValidasiBank: varchar("path_validasi_bank", { length: 255 }).default(
      "NULL",
    ),
    nomorBuktiKppn: varchar("nomor_bukti_kppn", { length: 100 }).default(
      "NULL",
    ),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalBuktiKppn: date("tanggal_bukti_kppn", { mode: "string" }).default(
      "NULL",
    ),
    pathBuktiKppn: varchar("path_bukti_kppn", { length: 255 }).default("NULL"),
    nilaiTindaklanjutAktual: decimal("nilai_tindaklanjut_aktual", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    nilaiRpTindaklanjutAktual: decimal("nilai_rp_tindaklanjut_aktual", {
      precision: 18,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    kodeMataUang: int("kode_mata_uang").default(1),
    kurs: decimal({ precision: 18, scale: 4 }).default("1.0000"),
    // you can use { mode: 'date' }, if you want to have Date as type for this column
    tanggalKurs: date("tanggal_kurs", { mode: "string" }).default("NULL"),
    createdAt: timestamp("created_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
    updatedAt: timestamp("updated_at", { mode: "string" }).default(
      "current_timestamp()",
    ),
  },
  (table) => [
    index("idx_tl_rekomendasi").on(table.rekomendasiId),
    index("idx_tl_temuan").on(table.temuanId),
    index("idx_tl_penyebab").on(table.penyebabId),
    index("idx_tl_nomor_lhp").on(table.nomorLhp),
    index("idx_tl_kode").on(table.kodeTindaklanjut),
    unique("uq_tindaklanjut").on(table.rekomendasiId, table.nomorTindaklanjut),
  ],
);
