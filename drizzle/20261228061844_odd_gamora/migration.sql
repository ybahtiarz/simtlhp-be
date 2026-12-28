-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "data_umum_lhp" (
	"id" bigserial PRIMARY KEY,
	"nomor_lhp" text NOT NULL,
	"tanggal_lhp" date,
	"nomor_surat_tugas" text,
	"tanggal_surat_tugas" date,
	"tahun_anggaran_obrik" integer,
	"kode_obrik" text,
	"nama_obrik" text,
	"nilai_obrik" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"nomor_loan" text,
	"kode_unit_pemeriksa" bigint,
	"kode_wasnal" bigint,
	"kode_provinsi" bigint,
	"kode_kabupaten_kota" text,
	"kode_kecamatan" text,
	"kode_jenis_lembaga" bigint,
	"kode_menko" bigint,
	"kode_departemen_lpnd_pemda" bigint,
	"kode_group_jenis_obrik" bigint,
	"kode_jenis_obrik" bigint,
	"kode_group_jenis_pemeriksaan" bigint,
	"kode_jenis_pemeriksaan" bigint,
	"tahun_pkpt" integer,
	"tanggal_entry" date,
	"tanggal_penggabungan" date,
	"nomor_arsip" text,
	"kode_jenis_anggaran" integer,
	"nilai_anggaran_obrik" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"realisasi_anggaran_obrik" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"anggaran_obrik_yg_diaudit" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"jumlah_kejadian_tp" bigint DEFAULT 0,
	"nilai_rp_tp" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"jumlah_kejadian_tpl" bigint DEFAULT 0,
	"nilai_rp_tpl" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"jumlah_kejadian_tpb" bigint DEFAULT 0,
	"nilai_rp_tpb" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"status_lhp" integer,
	"user_id" text,
	"tanggal_update_user_id" timestamp,
	"tanggal_koreksi" date,
	"nip_penanggung_jawab_obrik" text,
	"nama_penanggung_jawab_obrik" text,
	"kode_jenis_lembaga_kord" bigint,
	"kode_menko_kord" bigint,
	"kode_departemen_lpnd_pemda_kor" bigint,
	"user_id_insert" text,
	"jumlah_kejadian_potensi_kerugi" bigint DEFAULT 0,
	"nilai_rp_potensi_kerugian" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"path_lhp" text,
	"jumlah_temuan" integer DEFAULT 0 NOT NULL,
	"jumlah_temuan_selesai" integer DEFAULT 0 NOT NULL,
	"jumlah_rekomendasi" integer DEFAULT 0 NOT NULL,
	"jumlah_rekomendasi_selesai" integer DEFAULT 0 NOT NULL,
	"total_nilai_rekomendasi" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"saldo_keuangan" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"status" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "penyebab" (
	"id" bigserial PRIMARY KEY,
	"temuan_id" bigint NOT NULL,
	"nomor_sebab" integer NOT NULL,
	"kode_group_sebab" integer,
	"kode_sebab" integer,
	"memo_sebab" text,
	"status_sebab" integer,
	"is_auto_generated" integer DEFAULT 0 NOT NULL,
	"tanggal_koreksi" date,
	"user_id" text,
	"tanggal_update_user_id" timestamp,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "uq_penyebab_id_temuan" UNIQUE("id","temuan_id")
);
--> statement-breakpoint
CREATE TABLE "ref_kode_group_jenis_obrik" (
	"kode_group_jenis_obrik" integer PRIMARY KEY,
	"nama_group_jenis_obrik" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ref_kode_group_temuan" (
	"kode_group_temuan" integer PRIMARY KEY,
	"nama_kode_group_temuan" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ref_kode_group_tindaklanjut" (
	"kode_group_tindaklanjut" integer PRIMARY KEY,
	"nama_kode_group_tindaklanjut" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ref_kode_jenis_obrik" (
	"kode_jenis_obrik" integer PRIMARY KEY,
	"kode_group_jenis_obrik" integer NOT NULL,
	"nama_kode_jenis_obrik" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ref_kode_provinsi" (
	"kode_provinsi" integer PRIMARY KEY,
	"nama_provinsi" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ref_kode_temuan" (
	"kode_temuan" integer PRIMARY KEY,
	"kode_group_temuan" integer NOT NULL,
	"nama_kode_temuan" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ref_kode_tindaklanjut" (
	"kode_tindaklanjut" integer PRIMARY KEY,
	"kode_group_tindaklanjut" integer NOT NULL,
	"nama_kode_tindaklanjut" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rekomendasi" (
	"id" bigserial PRIMARY KEY,
	"penyebab_id" bigint NOT NULL,
	"temuan_id" bigint NOT NULL,
	"nomor_rekomendasi" integer NOT NULL,
	"kode_group_rekomendasi" integer,
	"kode_rekomendasi" integer,
	"nilai_rp_rekomendasi" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"memo_rekomendasi" text,
	"status_rekomendasi_legacy" integer,
	"tanggal_koreksi" date,
	"user_id" text,
	"tanggal_update_user_id" timestamp,
	"status_rekomendasi" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "uq_rekom_id_penyebab_temuan" UNIQUE("id","penyebab_id","temuan_id")
);
--> statement-breakpoint
CREATE TABLE "temuan" (
	"id" bigserial PRIMARY KEY,
	"lhp_id" bigint NOT NULL,
	"nomor_temuan" integer NOT NULL,
	"kode_group_temuan" integer,
	"kode_temuan" integer,
	"nilai_rp_temuan" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"memo_temuan" text,
	"status_temuan_legacy" integer,
	"jumlah_sebab" integer DEFAULT 0,
	"nilai_rp_rekomendasi" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"nilai_rp_tindaklanjut" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"tanggal_koreksi" date,
	"user_id" text,
	"tanggal_update_user_id" timestamp,
	"tanggal_entry" date,
	"tahun_anggaran" integer,
	"kode_jenis_anggaran" integer,
	"nilai_anggaran_obrik" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"realisasi_anggaran_obrik" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"anggaran_obrik_yg_diaudit" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"nilai_rp_potensi_kerugian" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"status_temuan" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "tindaklanjut" (
	"id" bigserial PRIMARY KEY,
	"rekomendasi_id" bigint NOT NULL,
	"penyebab_id" bigint NOT NULL,
	"temuan_id" bigint NOT NULL,
	"nomor_tindaklanjut" integer NOT NULL,
	"kode_group_tindaklanjut" integer,
	"kode_tindaklanjut" integer,
	"nilai_rp_tindaklanjut" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"total_nilai_rp_tindaklanjut" numeric(18,2) DEFAULT '0.00' NOT NULL,
	"bukti_tptd" text,
	"memo_tindaklanjut" text,
	"kode_status_tindaklanjut" integer,
	"tanggal_tindaklanjut" date,
	"tanggal_laporan" date,
	"user_id" text,
	"user_id_insert" text,
	"nomor_bukti_ssbp" text,
	"tanggal_ssbp" date,
	"path_ssbp" text,
	"nomor_validasi_bank" text,
	"tanggal_validasi_bank" date,
	"path_validasi_bank" text,
	"nomor_bukti_kppn" text,
	"tanggal_bukti_kppn" date,
	"path_bukti_kppn" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE INDEX "idx_lhp_deleted_at" ON "data_umum_lhp" ("deleted_at") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_lhp_jenis_obrik" ON "data_umum_lhp" ("kode_jenis_obrik") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_lhp_provinsi" ON "data_umum_lhp" ("kode_provinsi") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_lhp_status" ON "data_umum_lhp" ("status") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_lhp_tahun_pkpt" ON "data_umum_lhp" ("tahun_pkpt") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE UNIQUE INDEX "uq_lhp_nomor_lhp_active" ON "data_umum_lhp" ("nomor_lhp") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_penyebab_deleted_at" ON "penyebab" ("deleted_at") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_penyebab_temuan" ON "penyebab" ("temuan_id") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE UNIQUE INDEX "uq_penyebab_temuan_no_active" ON "penyebab" ("temuan_id","nomor_sebab") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_ref_kd_obrik_grp" ON "ref_kode_jenis_obrik" ("kode_group_jenis_obrik");--> statement-breakpoint
CREATE INDEX "idx_ref_kd_tem_grp" ON "ref_kode_temuan" ("kode_group_temuan");--> statement-breakpoint
CREATE INDEX "idx_ref_kd_tl_grp" ON "ref_kode_tindaklanjut" ("kode_group_tindaklanjut");--> statement-breakpoint
CREATE INDEX "idx_rek_deleted_at" ON "rekomendasi" ("deleted_at") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_rek_penyebab" ON "rekomendasi" ("penyebab_id") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_rek_status" ON "rekomendasi" ("status_rekomendasi") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_rek_temuan" ON "rekomendasi" ("temuan_id") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE UNIQUE INDEX "uq_rekom_penyebab_no_active" ON "rekomendasi" ("penyebab_id","nomor_rekomendasi") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_temuan_deleted_at" ON "temuan" ("deleted_at") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_temuan_kode" ON "temuan" ("kode_temuan") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_temuan_lhp" ON "temuan" ("lhp_id") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_temuan_status" ON "temuan" ("status_temuan") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE UNIQUE INDEX "uq_temuan_lhp_no_active" ON "temuan" ("lhp_id","nomor_temuan") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_tl_deleted_at" ON "tindaklanjut" ("deleted_at") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_tl_kode" ON "tindaklanjut" ("kode_tindaklanjut") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_tl_rekomendasi" ON "tindaklanjut" ("rekomendasi_id") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE INDEX "idx_tl_temuan" ON "tindaklanjut" ("temuan_id") WHERE (deleted_at IS NULL);--> statement-breakpoint
CREATE UNIQUE INDEX "uq_tl_rekom_no_active" ON "tindaklanjut" ("rekomendasi_id","nomor_tindaklanjut") WHERE (deleted_at IS NULL);--> statement-breakpoint
ALTER TABLE "ref_kode_tindaklanjut" ADD CONSTRAINT "fk_ref_tl_group" FOREIGN KEY ("kode_group_tindaklanjut") REFERENCES "ref_kode_group_tindaklanjut"("kode_group_tindaklanjut");--> statement-breakpoint
ALTER TABLE "ref_kode_temuan" ADD CONSTRAINT "fk_ref_temuan_group" FOREIGN KEY ("kode_group_temuan") REFERENCES "ref_kode_group_temuan"("kode_group_temuan");--> statement-breakpoint
ALTER TABLE "ref_kode_jenis_obrik" ADD CONSTRAINT "fk_ref_obrik_group" FOREIGN KEY ("kode_group_jenis_obrik") REFERENCES "ref_kode_group_jenis_obrik"("kode_group_jenis_obrik");--> statement-breakpoint
ALTER TABLE "temuan" ADD CONSTRAINT "fk_temuan_lhp" FOREIGN KEY ("lhp_id") REFERENCES "data_umum_lhp"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "penyebab" ADD CONSTRAINT "fk_penyebab_temuan" FOREIGN KEY ("temuan_id") REFERENCES "temuan"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "rekomendasi" ADD CONSTRAINT "fk_rek_penyebab_komposit" FOREIGN KEY ("penyebab_id","temuan_id") REFERENCES "penyebab"("id","temuan_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "tindaklanjut" ADD CONSTRAINT "fk_tl_rekomendasi_komposit" FOREIGN KEY ("rekomendasi_id","penyebab_id","temuan_id") REFERENCES "rekomendasi"("id","penyebab_id","temuan_id") ON DELETE CASCADE;--> statement-breakpoint
CREATE VIEW "v_audit_data_anomali" AS (SELECT 'PENYEBAB_AUTO_HEALED'::text AS jenis_catatan, l.nomor_lhp, t.nomor_temuan, p.nomor_sebab, NULL::integer AS nomor_rekomendasi, p.memo_sebab AS keterangan, NULL::integer AS status_legacy, p.status_sebab AS status_baru FROM penyebab p JOIN temuan t ON p.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE p.deleted_at IS NULL AND p.is_auto_generated = 1 UNION ALL SELECT 'SELISIH_STATUS_REKOMENDASI'::text AS jenis_catatan, l.nomor_lhp, t.nomor_temuan, p.nomor_sebab, r.nomor_rekomendasi, r.memo_rekomendasi AS keterangan, r.status_rekomendasi_legacy AS status_legacy, r.status_rekomendasi AS status_baru FROM rekomendasi r JOIN penyebab p ON r.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON r.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE r.deleted_at IS NULL AND r.status_rekomendasi_legacy IS NOT NULL AND r.status_rekomendasi_legacy <> r.status_rekomendasi);--> statement-breakpoint
CREATE VIEW "v_rekap_lhp_dashboard" AS (SELECT l.id AS lhp_id, l.nomor_lhp, l.tanggal_lhp, l.nomor_surat_tugas, l.tahun_pkpt, l.tahun_anggaran_obrik, l.kode_obrik, l.nama_obrik, l.kode_provinsi, p.nama_provinsi, l.kode_group_jenis_obrik, gjo.nama_group_jenis_obrik, l.kode_jenis_obrik, jo.nama_kode_jenis_obrik, l.jumlah_temuan, l.jumlah_temuan_selesai, l.jumlah_rekomendasi, l.jumlah_rekomendasi_selesai, CASE WHEN l.jumlah_rekomendasi > 0 THEN round(l.jumlah_rekomendasi_selesai::numeric * 100.0 / l.jumlah_rekomendasi::numeric, 2) ELSE 100.00 END AS persen_rekomendasi_selesai, l.total_nilai_rekomendasi, l.saldo_keuangan, l.total_nilai_rekomendasi - l.saldo_keuangan AS total_tl_disetujui, l.status FROM data_umum_lhp l LEFT JOIN ref_kode_provinsi p ON l.kode_provinsi = p.kode_provinsi LEFT JOIN ref_kode_group_jenis_obrik gjo ON l.kode_group_jenis_obrik = gjo.kode_group_jenis_obrik LEFT JOIN ref_kode_jenis_obrik jo ON l.kode_jenis_obrik = jo.kode_jenis_obrik WHERE l.deleted_at IS NULL);--> statement-breakpoint
CREATE VIEW "v_rekomendasi_lengkap" AS (SELECT r.id, r.penyebab_id, r.temuan_id, r.nomor_rekomendasi, r.kode_group_rekomendasi, r.kode_rekomendasi, r.nilai_rp_rekomendasi, r.memo_rekomendasi, r.status_rekomendasi_legacy, r.tanggal_koreksi, r.user_id, r.tanggal_update_user_id, r.status_rekomendasi, r.created_at, r.updated_at, r.deleted_at, p.nomor_sebab, p.kode_sebab, p.memo_sebab, t.lhp_id, t.nomor_temuan, t.kode_temuan, t.nilai_rp_temuan, t.memo_temuan, l.nomor_lhp, l.tanggal_lhp, l.nama_obrik, l.tahun_pkpt FROM rekomendasi r JOIN penyebab p ON r.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON r.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE r.deleted_at IS NULL);--> statement-breakpoint
CREATE VIEW "v_saldo_rekomendasi_aktif" AS (SELECT r.id AS rekomendasi_id, l.id AS lhp_id, l.nomor_lhp, l.tanggal_lhp, l.tahun_pkpt, l.kode_obrik, l.nama_obrik, l.nama_penanggung_jawab_obrik, t.nomor_temuan, p.nomor_sebab, r.nomor_rekomendasi, r.memo_rekomendasi, r.status_rekomendasi, r.nilai_rp_rekomendasi, COALESCE(sum(tl.nilai_rp_tindaklanjut), 0.00) AS nilai_tl_masuk, GREATEST(0.00, r.nilai_rp_rekomendasi - COALESCE(sum(tl.nilai_rp_tindaklanjut), 0.00)) AS sisa_saldo, count(tl.id) AS jumlah_kali_tl, max(tl.tanggal_tindaklanjut) AS tanggal_tl_terakhir FROM rekomendasi r JOIN penyebab p ON r.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON r.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL LEFT JOIN tindaklanjut tl ON tl.rekomendasi_id = r.id AND tl.deleted_at IS NULL WHERE r.deleted_at IS NULL AND (r.status_rekomendasi = ANY (ARRAY[1, 2])) GROUP BY r.id, l.id, l.nomor_lhp, l.tanggal_lhp, l.tahun_pkpt, l.kode_obrik, l.nama_obrik, l.nama_penanggung_jawab_obrik, t.nomor_temuan, p.nomor_sebab, r.nomor_rekomendasi, r.memo_rekomendasi, r.status_rekomendasi, r.nilai_rp_rekomendasi);--> statement-breakpoint
CREATE VIEW "v_statistik_per_tahun_pkpt" AS (SELECT COALESCE(tahun_pkpt, 0) AS tahun_pkpt, count(id) AS total_lhp, sum( CASE WHEN status = 3 THEN 1 ELSE 0 END) AS lhp_selesai, sum( CASE WHEN status = 2 THEN 1 ELSE 0 END) AS lhp_proses, sum( CASE WHEN status = 1 THEN 1 ELSE 0 END) AS lhp_belum, sum(jumlah_temuan) AS total_temuan, sum(jumlah_temuan_selesai) AS total_temuan_selesai, sum(jumlah_rekomendasi) AS total_rekomendasi, sum(jumlah_rekomendasi_selesai) AS total_rekomendasi_selesai, COALESCE(sum(total_nilai_rekomendasi), 0.00) AS total_nilai_rekomendasi, COALESCE(sum(saldo_keuangan), 0.00) AS total_saldo_keuangan FROM data_umum_lhp WHERE deleted_at IS NULL GROUP BY (COALESCE(tahun_pkpt, 0)) ORDER BY (COALESCE(tahun_pkpt, 0)) DESC);--> statement-breakpoint
CREATE VIEW "v_temuan_lengkap" AS (SELECT t.id AS temuan_id, t.nomor_temuan, t.kode_group_temuan, gt.nama_kode_group_temuan, t.kode_temuan, kt.nama_kode_temuan, t.nilai_rp_temuan, t.memo_temuan, t.status_temuan, t.jumlah_sebab, l.id AS lhp_id, l.nomor_lhp, l.tanggal_lhp, l.tahun_pkpt, l.kode_obrik, l.nama_obrik, l.kode_provinsi, p.nama_provinsi, l.kode_jenis_obrik, jo.nama_kode_jenis_obrik FROM temuan t JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL LEFT JOIN ref_kode_group_temuan gt ON t.kode_group_temuan = gt.kode_group_temuan LEFT JOIN ref_kode_temuan kt ON t.kode_temuan = kt.kode_temuan LEFT JOIN ref_kode_provinsi p ON l.kode_provinsi = p.kode_provinsi LEFT JOIN ref_kode_jenis_obrik jo ON l.kode_jenis_obrik = jo.kode_jenis_obrik WHERE t.deleted_at IS NULL);--> statement-breakpoint
CREATE VIEW "v_tindaklanjut_lengkap" AS (SELECT tl.id, tl.rekomendasi_id, tl.penyebab_id, tl.temuan_id, tl.nomor_tindaklanjut, tl.kode_group_tindaklanjut, tl.kode_tindaklanjut, tl.nilai_rp_tindaklanjut, tl.total_nilai_rp_tindaklanjut, tl.bukti_tptd, tl.memo_tindaklanjut, tl.kode_status_tindaklanjut, tl.tanggal_tindaklanjut, tl.tanggal_laporan, tl.user_id, tl.user_id_insert, tl.nomor_bukti_ssbp, tl.tanggal_ssbp, tl.path_ssbp, tl.nomor_validasi_bank, tl.tanggal_validasi_bank, tl.path_validasi_bank, tl.nomor_bukti_kppn, tl.tanggal_bukti_kppn, tl.path_bukti_kppn, tl.created_at, tl.updated_at, tl.deleted_at, r.nomor_rekomendasi, r.nilai_rp_rekomendasi, r.status_rekomendasi, p.nomor_sebab, p.memo_sebab, t.lhp_id, t.nomor_temuan, l.nomor_lhp, l.tanggal_lhp, l.nama_obrik, l.tahun_pkpt FROM tindaklanjut tl JOIN rekomendasi r ON tl.rekomendasi_id = r.id AND r.deleted_at IS NULL JOIN penyebab p ON tl.penyebab_id = p.id AND p.deleted_at IS NULL JOIN temuan t ON tl.temuan_id = t.id AND t.deleted_at IS NULL JOIN data_umum_lhp l ON t.lhp_id = l.id AND l.deleted_at IS NULL WHERE tl.deleted_at IS NULL);
*/