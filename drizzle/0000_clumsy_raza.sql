-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE `data_umum_lhp` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`nomor_lhp` varchar(100) NOT NULL,
	`tanggal_lhp` date DEFAULT 'NULL',
	`nomor_surat_tugas` varchar(100) DEFAULT 'NULL',
	`tanggal_surat_tugas` date DEFAULT 'NULL',
	`tahun_anggaran_obrik` int(11) DEFAULT 'NULL',
	`kode_obrik` varchar(50) DEFAULT 'NULL',
	`nama_obrik` varchar(255) DEFAULT 'NULL',
	`nilai_obrik` decimal(18,2) DEFAULT '0.00',
	`nomor_loan` varchar(100) DEFAULT 'NULL',
	`kode_unit_pemeriksa` int(11) DEFAULT 'NULL',
	`kode_wasnal` int(11) DEFAULT 'NULL',
	`kode_provinsi` int(11) DEFAULT 'NULL',
	`kode_kabupaten_kota` varchar(20) DEFAULT 'NULL',
	`kode_kecamatan` varchar(20) DEFAULT 'NULL',
	`kode_jenis_lembaga` int(11) DEFAULT 'NULL',
	`kode_menko` int(11) DEFAULT 'NULL',
	`kode_departemen_lpnd_pemda` bigint(20) DEFAULT 'NULL',
	`kode_group_jenis_obrik` int(11) DEFAULT 'NULL',
	`kode_jenis_obrik` int(11) DEFAULT 'NULL',
	`kode_group_jenis_pemeriksaan` int(11) DEFAULT 'NULL',
	`kode_jenis_pemeriksaan` int(11) DEFAULT 'NULL',
	`tahun_pkpt` int(11) DEFAULT 'NULL',
	`tanggal_entry` date DEFAULT 'NULL',
	`tanggal_penggabungan` date DEFAULT 'NULL',
	`nomor_arsip` varchar(100) DEFAULT 'NULL',
	`kode_jenis_anggaran` int(11) DEFAULT 'NULL',
	`nilai_anggaran_obrik` decimal(18,2) DEFAULT '0.00',
	`realisasi_anggaran_obrik` decimal(18,2) DEFAULT '0.00',
	`anggaran_obrik_yg_diaudit` decimal(18,2) DEFAULT '0.00',
	`jumlah_kejadian_tp` int(11) DEFAULT 0,
	`nilai_rp_tp` decimal(18,2) DEFAULT '0.00',
	`jumlah_kejadian_tpl` int(11) DEFAULT 0,
	`nilai_rp_tpl` decimal(18,2) DEFAULT '0.00',
	`jumlah_kejadian_tpb` int(11) DEFAULT 0,
	`nilai_rp_tpb` decimal(18,2) DEFAULT '0.00',
	`status_lhp` int(11) DEFAULT 'NULL',
	`user_id` varchar(50) DEFAULT 'NULL',
	`tanggal_update_user_id` datetime DEFAULT 'NULL',
	`tanggal_koreksi` date DEFAULT 'NULL',
	`nip_penanggung_jawab_obrik` varchar(50) DEFAULT 'NULL',
	`nama_penanggung_jawab_obrik` varchar(255) DEFAULT 'NULL',
	`kode_jenis_lembaga_kord` int(11) DEFAULT 'NULL',
	`kode_menko_kord` int(11) DEFAULT 'NULL',
	`kode_departemen_lpnd_pemda_kor` bigint(20) DEFAULT 'NULL',
	`user_id_insert` varchar(50) DEFAULT 'NULL',
	`jumlah_kejadian_potensi_kerugi` int(11) DEFAULT 0,
	`nilai_rp_potensi_kerugian` decimal(18,2) DEFAULT '0.00',
	`path_lhp` varchar(255) DEFAULT 'NULL',
	`jumlah_temuan` int(11) NOT NULL DEFAULT 0,
	`jumlah_temuan_selesai` int(11) NOT NULL DEFAULT 0,
	`jumlah_rekomendasi` int(11) NOT NULL DEFAULT 0,
	`jumlah_rekomendasi_selesai` int(11) NOT NULL DEFAULT 0,
	`total_nilai_rekomendasi` decimal(18,2) NOT NULL DEFAULT '0.00',
	`saldo_keuangan` decimal(18,2) NOT NULL DEFAULT '0.00',
	`status` tinyint(4) NOT NULL DEFAULT 1,
	`created_at` timestamp DEFAULT 'current_timestamp()',
	`updated_at` timestamp DEFAULT 'current_timestamp()',
	CONSTRAINT `uq_nomor_lhp` UNIQUE(`nomor_lhp`)
);
--> statement-breakpoint
CREATE TABLE `penyebab` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`temuan_id` bigint(20) unsigned NOT NULL,
	`nomor_lhp` varchar(100) NOT NULL,
	`nomor_temuan` int(11) NOT NULL,
	`nomor_sebab` int(11) NOT NULL,
	`kode_group_sebab` int(11) DEFAULT 'NULL',
	`kode_sebab` int(11) DEFAULT 'NULL',
	`memo_sebab` text DEFAULT 'NULL',
	`status_sebab` int(11) DEFAULT 'NULL',
	`tanggal_koreksi` date DEFAULT 'NULL',
	`user_id` varchar(50) DEFAULT 'NULL',
	`tanggal_update_user_id` datetime DEFAULT 'NULL',
	`created_at` timestamp DEFAULT 'current_timestamp()',
	`updated_at` timestamp DEFAULT 'current_timestamp()',
	CONSTRAINT `uq_penyebab` UNIQUE(`temuan_id`,`nomor_sebab`)
);
--> statement-breakpoint
CREATE TABLE `ref_kode_group_jenis_obrik` (
	`kode_group_jenis_obrik` int(11) NOT NULL,
	`nama_group_jenis_obrik` varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ref_kode_group_temuan` (
	`kode_group_temuan` int(11) NOT NULL,
	`nama_kode_group_temuan` varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ref_kode_group_tindaklanjut` (
	`kode_group_tindaklanjut` int(11) NOT NULL,
	`nama_kode_group_tindaklanjut` varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ref_kode_jenis_obrik` (
	`kode_jenis_obrik` int(11) NOT NULL,
	`kode_group_jenis_obrik` int(11) NOT NULL,
	`nama_kode_jenis_obrik` varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ref_kode_provinsi` (
	`kode_provinsi` int(11) NOT NULL,
	`nama_provinsi` varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ref_kode_temuan` (
	`kode_temuan` int(11) NOT NULL,
	`kode_group_temuan` int(11) NOT NULL,
	`nama_kode_temuan` varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ref_kode_tindaklanjut` (
	`kode_tindaklanjut` int(11) NOT NULL,
	`kode_group_tindaklanjut` int(11) NOT NULL,
	`nama_kode_tindaklanjut` varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `rekomendasi` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`temuan_id` bigint(20) unsigned NOT NULL,
	`penyebab_id` bigint(20) unsigned DEFAULT 'NULL',
	`nomor_lhp` varchar(100) NOT NULL,
	`nomor_temuan` int(11) NOT NULL,
	`nomor_sebab` int(11) DEFAULT 'NULL',
	`nomor_rekomendasi` int(11) NOT NULL,
	`kode_group_rekomendasi` int(11) DEFAULT 'NULL',
	`kode_rekomendasi` int(11) DEFAULT 'NULL',
	`nilai_rp_rekomendasi` decimal(18,2) NOT NULL DEFAULT '0.00',
	`memo_rekomendasi` text DEFAULT 'NULL',
	`status_rekomendasi_legacy` int(11) DEFAULT 'NULL',
	`tanggal_koreksi` date DEFAULT 'NULL',
	`user_id` varchar(50) DEFAULT 'NULL',
	`tanggal_update_user_id` datetime DEFAULT 'NULL',
	`nilai_rekomendasi_aktual` decimal(18,2) NOT NULL DEFAULT '0.00',
	`nilai_rp_rekomendasi_aktual` decimal(18,2) NOT NULL DEFAULT '0.00',
	`kode_mata_uang` int(11) DEFAULT 1,
	`kurs` decimal(18,4) DEFAULT '1.0000',
	`tanggal_kurs` date DEFAULT 'NULL',
	`status_rekomendasi` tinyint(4) NOT NULL DEFAULT 1,
	`created_at` timestamp DEFAULT 'current_timestamp()',
	`updated_at` timestamp DEFAULT 'current_timestamp()',
	CONSTRAINT `uq_rekomendasi` UNIQUE(`temuan_id`,`nomor_sebab`,`nomor_rekomendasi`)
);
--> statement-breakpoint
CREATE TABLE `temuan` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`lhp_id` bigint(20) unsigned NOT NULL,
	`nomor_lhp` varchar(100) NOT NULL,
	`nomor_temuan` int(11) NOT NULL,
	`kode_group_temuan` int(11) DEFAULT 'NULL',
	`kode_temuan` int(11) DEFAULT 'NULL',
	`nilai_rp_temuan` decimal(18,2) NOT NULL DEFAULT '0.00',
	`memo_temuan` text DEFAULT 'NULL',
	`status_temuan_legacy` int(11) DEFAULT 'NULL',
	`jumlah_sebab` int(11) DEFAULT 0,
	`nilai_rp_rekomendasi` decimal(18,2) DEFAULT '0.00',
	`nilai_rp_tindaklanjut` decimal(18,2) DEFAULT '0.00',
	`tanggal_koreksi` date DEFAULT 'NULL',
	`user_id` varchar(50) DEFAULT 'NULL',
	`tanggal_update_user_id` datetime DEFAULT 'NULL',
	`tanggal_entry` date DEFAULT 'NULL',
	`tahun_anggaran` int(11) DEFAULT 'NULL',
	`kode_jenis_anggaran` int(11) DEFAULT 'NULL',
	`nilai_anggaran_obrik` decimal(18,2) DEFAULT '0.00',
	`realisasi_anggaran_obrik` decimal(18,2) DEFAULT '0.00',
	`anggaran_obrik_yg_diaudit` decimal(18,2) DEFAULT '0.00',
	`nilai_rp_potensi_kerugian` decimal(18,2) DEFAULT '0.00',
	`nilai_temuan_aktual` decimal(18,2) NOT NULL DEFAULT '0.00',
	`nilai_rp_temuan_aktual` decimal(18,2) NOT NULL DEFAULT '0.00',
	`kode_mata_uang` int(11) DEFAULT 1,
	`kurs` decimal(18,4) DEFAULT '1.0000',
	`tanggal_kurs` date DEFAULT 'NULL',
	`status_temuan` tinyint(4) NOT NULL DEFAULT 1,
	`created_at` timestamp DEFAULT 'current_timestamp()',
	`updated_at` timestamp DEFAULT 'current_timestamp()',
	CONSTRAINT `uq_temuan` UNIQUE(`lhp_id`,`nomor_temuan`)
);
--> statement-breakpoint
CREATE TABLE `tindaklanjut` (
	`id` bigint(20) unsigned AUTO_INCREMENT NOT NULL,
	`rekomendasi_id` bigint(20) unsigned NOT NULL,
	`temuan_id` bigint(20) unsigned NOT NULL,
	`penyebab_id` bigint(20) unsigned DEFAULT 'NULL',
	`nomor_lhp` varchar(100) NOT NULL,
	`nomor_temuan` int(11) NOT NULL,
	`nomor_sebab` int(11) DEFAULT 'NULL',
	`nomor_rekomendasi` int(11) NOT NULL,
	`nomor_tindaklanjut` int(11) NOT NULL,
	`kode_group_tindaklanjut` int(11) DEFAULT 'NULL',
	`kode_tindaklanjut` int(11) DEFAULT 'NULL',
	`nilai_rp_tindaklanjut` decimal(18,2) NOT NULL DEFAULT '0.00',
	`total_nilai_rp_tindaklanjut` decimal(18,2) NOT NULL DEFAULT '0.00',
	`bukti_tptd` varchar(255) DEFAULT 'NULL',
	`memo_tindaklanjut` text DEFAULT 'NULL',
	`kode_status_tindaklanjut` int(11) DEFAULT 'NULL',
	`tanggal_tindaklanjut` date DEFAULT 'NULL',
	`tanggal_laporan` date DEFAULT 'NULL',
	`user_id` varchar(50) DEFAULT 'NULL',
	`user_id_insert` varchar(50) DEFAULT 'NULL',
	`nomor_bukti_ssbp` varchar(100) DEFAULT 'NULL',
	`tanggal_ssbp` date DEFAULT 'NULL',
	`path_ssbp` varchar(255) DEFAULT 'NULL',
	`nomor_validasi_bank` varchar(100) DEFAULT 'NULL',
	`tanggal_validasi_bank` date DEFAULT 'NULL',
	`path_validasi_bank` varchar(255) DEFAULT 'NULL',
	`nomor_bukti_kppn` varchar(100) DEFAULT 'NULL',
	`tanggal_bukti_kppn` date DEFAULT 'NULL',
	`path_bukti_kppn` varchar(255) DEFAULT 'NULL',
	`nilai_tindaklanjut_aktual` decimal(18,2) NOT NULL DEFAULT '0.00',
	`nilai_rp_tindaklanjut_aktual` decimal(18,2) NOT NULL DEFAULT '0.00',
	`kode_mata_uang` int(11) DEFAULT 1,
	`kurs` decimal(18,4) DEFAULT '1.0000',
	`tanggal_kurs` date DEFAULT 'NULL',
	`created_at` timestamp DEFAULT 'current_timestamp()',
	`updated_at` timestamp DEFAULT 'current_timestamp()',
	CONSTRAINT `uq_tindaklanjut` UNIQUE(`rekomendasi_id`,`nomor_tindaklanjut`)
);
--> statement-breakpoint
ALTER TABLE `penyebab` ADD CONSTRAINT `fk_penyebab_temuan` FOREIGN KEY (`temuan_id`) REFERENCES `temuan`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `rekomendasi` ADD CONSTRAINT `fk_rek_penyebab` FOREIGN KEY (`penyebab_id`) REFERENCES `penyebab`(`id`) ON DELETE set null ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `rekomendasi` ADD CONSTRAINT `fk_rek_temuan` FOREIGN KEY (`temuan_id`) REFERENCES `temuan`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `temuan` ADD CONSTRAINT `fk_temuan_lhp` FOREIGN KEY (`lhp_id`) REFERENCES `data_umum_lhp`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `tindaklanjut` ADD CONSTRAINT `fk_tl_penyebab` FOREIGN KEY (`penyebab_id`) REFERENCES `penyebab`(`id`) ON DELETE set null ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `tindaklanjut` ADD CONSTRAINT `fk_tl_rekomendasi` FOREIGN KEY (`rekomendasi_id`) REFERENCES `rekomendasi`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
ALTER TABLE `tindaklanjut` ADD CONSTRAINT `fk_tl_temuan` FOREIGN KEY (`temuan_id`) REFERENCES `temuan`(`id`) ON DELETE cascade ON UPDATE restrict;--> statement-breakpoint
CREATE INDEX `idx_lhp_tahun_pkpt` ON `data_umum_lhp` (`tahun_pkpt`);--> statement-breakpoint
CREATE INDEX `idx_lhp_provinsi` ON `data_umum_lhp` (`kode_provinsi`);--> statement-breakpoint
CREATE INDEX `idx_lhp_jenis_obrik` ON `data_umum_lhp` (`kode_jenis_obrik`);--> statement-breakpoint
CREATE INDEX `idx_lhp_status` ON `data_umum_lhp` (`status`);--> statement-breakpoint
CREATE INDEX `idx_penyebab_nomor_lhp` ON `penyebab` (`nomor_lhp`);--> statement-breakpoint
CREATE INDEX `idx_ref_kd_obrik_grp` ON `ref_kode_jenis_obrik` (`kode_group_jenis_obrik`);--> statement-breakpoint
CREATE INDEX `idx_ref_kd_tem_grp` ON `ref_kode_temuan` (`kode_group_temuan`);--> statement-breakpoint
CREATE INDEX `idx_ref_kd_tl_grp` ON `ref_kode_tindaklanjut` (`kode_group_tindaklanjut`);--> statement-breakpoint
CREATE INDEX `idx_rek_temuan` ON `rekomendasi` (`temuan_id`);--> statement-breakpoint
CREATE INDEX `idx_rek_penyebab` ON `rekomendasi` (`penyebab_id`);--> statement-breakpoint
CREATE INDEX `idx_rek_nomor_lhp` ON `rekomendasi` (`nomor_lhp`);--> statement-breakpoint
CREATE INDEX `idx_rek_status` ON `rekomendasi` (`status_rekomendasi`);--> statement-breakpoint
CREATE INDEX `idx_temuan_nomor_lhp` ON `temuan` (`nomor_lhp`);--> statement-breakpoint
CREATE INDEX `idx_temuan_kode` ON `temuan` (`kode_temuan`);--> statement-breakpoint
CREATE INDEX `idx_temuan_status` ON `temuan` (`status_temuan`);--> statement-breakpoint
CREATE INDEX `idx_tl_rekomendasi` ON `tindaklanjut` (`rekomendasi_id`);--> statement-breakpoint
CREATE INDEX `idx_tl_temuan` ON `tindaklanjut` (`temuan_id`);--> statement-breakpoint
CREATE INDEX `idx_tl_penyebab` ON `tindaklanjut` (`penyebab_id`);--> statement-breakpoint
CREATE INDEX `idx_tl_nomor_lhp` ON `tindaklanjut` (`nomor_lhp`);--> statement-breakpoint
CREATE INDEX `idx_tl_kode` ON `tindaklanjut` (`kode_tindaklanjut`);
*/