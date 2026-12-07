<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

/**
 * Data master Indeks Desa (Permendesa PDTT No. 9 Tahun 2024).
 * Aman dijalankan ulang: memakai upsert, tidak menyentuh data skor tahunan.
 * php artisan db:seed --class=IndeksDesaSeeder
 */
class IndeksDesaSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('indeks_dimensi')->upsert([
            ['id' => 1, 'kode' => 'LD',   'nama' => 'Layanan Dasar',                 'urutan' => 1],
            ['id' => 2, 'kode' => 'SOS',  'nama' => 'Sosial',                        'urutan' => 2],
            ['id' => 3, 'kode' => 'EKO',  'nama' => 'Ekonomi',                       'urutan' => 3],
            ['id' => 4, 'kode' => 'LING', 'nama' => 'Lingkungan',                    'urutan' => 4],
            ['id' => 5, 'kode' => 'AKS',  'nama' => 'Aksesibilitas',                 'urutan' => 5],
            ['id' => 6, 'kode' => 'TKP',  'nama' => 'Tata Kelola Pemerintahan Desa', 'urutan' => 6],
        ], ['id'], ['kode', 'nama', 'urutan']);

        // skor maksimal sesuai Tabel Perhitungan Skor Indeks Desa (Lampiran hlm. 18–57), total 635
        DB::table('indeks_sub_dimensi')->upsert([
            ['id' => 1,  'dimensi_id' => 1, 'kode' => 'LD1',   'nama' => 'Pendidikan',                     'skor_maks_default' => 45,  'urutan' => 1],
            ['id' => 2,  'dimensi_id' => 1, 'kode' => 'LD2',   'nama' => 'Kesehatan',                      'skor_maks_default' => 100, 'urutan' => 2],
            ['id' => 3,  'dimensi_id' => 1, 'kode' => 'LD3',   'nama' => 'Utilitas Dasar',                 'skor_maks_default' => 25,  'urutan' => 3],
            ['id' => 4,  'dimensi_id' => 2, 'kode' => 'SOS1',  'nama' => 'Aktivitas',                      'skor_maks_default' => 65,  'urutan' => 1],
            ['id' => 5,  'dimensi_id' => 2, 'kode' => 'SOS2',  'nama' => 'Fasilitas Masyarakat',           'skor_maks_default' => 20,  'urutan' => 2],
            ['id' => 6,  'dimensi_id' => 3, 'kode' => 'EKO1',  'nama' => 'Produksi Desa',                  'skor_maks_default' => 40,  'urutan' => 1],
            ['id' => 7,  'dimensi_id' => 3, 'kode' => 'EKO2',  'nama' => 'Fasilitasi Pendukung Ekonomi',   'skor_maks_default' => 120, 'urutan' => 2],
            ['id' => 8,  'dimensi_id' => 4, 'kode' => 'LING1', 'nama' => 'Pengelolaan Lingkungan',         'skor_maks_default' => 65,  'urutan' => 1],
            ['id' => 9,  'dimensi_id' => 4, 'kode' => 'LING2', 'nama' => 'Penanggulangan Bencana',         'skor_maks_default' => 25,  'urutan' => 2],
            ['id' => 10, 'dimensi_id' => 5, 'kode' => 'AKS1',  'nama' => 'Kondisi Akses Jalan',            'skor_maks_default' => 20,  'urutan' => 1],
            ['id' => 11, 'dimensi_id' => 5, 'kode' => 'AKS2',  'nama' => 'Kemudahan Akses',                'skor_maks_default' => 30,  'urutan' => 2],
            ['id' => 12, 'dimensi_id' => 6, 'kode' => 'TKP1',  'nama' => 'Kelembagaan dan Pelayanan Desa', 'skor_maks_default' => 35, 'urutan' => 1],
            ['id' => 13, 'dimensi_id' => 6, 'kode' => 'TKP2',  'nama' => 'Tata Kelola Keuangan Desa',      'skor_maks_default' => 45, 'urutan' => 2],
        ], ['id'], ['dimensi_id', 'kode', 'nama', 'skor_maks_default', 'urutan']);

        // peringkat 1 = terendah. Rentang sesuai Pasal 26 Permendesa 9/2024 (bersambung per 0,01).
        DB::table('indeks_status')->upsert([
            ['id' => 1, 'nama' => 'Sangat Tertinggal', 'nilai_min' => 0.00,  'nilai_max' => 49.48,  'tingkat_kemandirian' => 'Sangat terbatas', 'peringkat' => 1],
            ['id' => 2, 'nama' => 'Tertinggal',        'nilai_min' => 49.49, 'nilai_max' => 57.38,  'tingkat_kemandirian' => 'Terbatas',        'peringkat' => 2],
            ['id' => 3, 'nama' => 'Berkembang',        'nilai_min' => 57.39, 'nilai_max' => 69.34,  'tingkat_kemandirian' => 'Cukup baik',      'peringkat' => 3],
            ['id' => 4, 'nama' => 'Maju',              'nilai_min' => 69.35, 'nilai_max' => 79.62,  'tingkat_kemandirian' => 'Baik',            'peringkat' => 4],
            ['id' => 5, 'nama' => 'Mandiri',           'nilai_min' => 79.63, 'nilai_max' => 100.00, 'tingkat_kemandirian' => 'Sangat baik',     'peringkat' => 5],
        ], ['id'], ['nama', 'nilai_min', 'nilai_max', 'tingkat_kemandirian', 'peringkat']);
    }
}
