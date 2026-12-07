<?php

namespace Database\Seeders;

use App\Models\Apbs_Items;
use App\Models\Apbs_Kelompok;
use Illuminate\Database\Seeder;

// Data dummy APBDes TA 2024-2026. Jalankan: php artisan db:seed --class=ApbsDesaSeeder
// Aman dijalankan ulang (tanpa duplikat). Total belanja + pengeluaran pembiayaan sengaja di bawah
// pendapatan + SILPA, sesuai aturan ApbsDesa::validateBatasAnggaranBelanja.
class ApbsDesaSeeder extends Seeder
{
    public function run(): void
    {
        // [jenis, nama kelompok, [uraian => anggaran]] untuk TA 2026; tahun sebelumnya diturunkan dari angka ini
        // kelompok Pembiayaan yang namanya mengandung "pengeluaran" dihitung sebagai pengeluaran pembiayaan
        $apbdes = [
            ['Pendapatan', 'Pendapatan Asli Desa', [
                'Hasil Usaha BUMDes' => 25_000_000,
                'Hasil Pengelolaan Tanah Kas Desa' => 15_000_000,
                'Swadaya dan Partisipasi Masyarakat' => 10_000_000,
            ]],
            ['Pendapatan', 'Pendapatan Transfer', [
                'Dana Desa (DD)' => 1_050_000_000,
                'Alokasi Dana Desa (ADD)' => 420_000_000,
                'Bagi Hasil Pajak dan Retribusi Daerah' => 35_000_000,
                'Bantuan Keuangan Provinsi Sulawesi Barat' => 50_000_000,
            ]],
            ['Pendapatan', 'Pendapatan Lain-lain', [
                'Bunga Bank' => 3_500_000,
            ]],
            ['Belanja', 'Bidang Penyelenggaraan Pemerintahan Desa', [
                'Penghasilan Tetap dan Tunjangan Kepala Desa & Perangkat Desa' => 520_000_000,
                'Operasional Kantor Desa' => 60_000_000,
                'Tunjangan dan Operasional BPD' => 72_000_000,
                'Penyusunan Dokumen Perencanaan Desa (RPJMDes/RKPDes)' => 15_000_000,
            ]],
            ['Belanja', 'Bidang Pelaksanaan Pembangunan Desa', [
                'Pembangunan Jalan Desa Tahap 2 (1,2 km)' => 450_000_000,
                'Rehabilitasi Saluran Irigasi Persawahan' => 175_000_000,
                'Penyelenggaraan Posyandu dan PMT Balita' => 45_000_000,
                'Pemasangan Penerangan Jalan Desa' => 60_000_000,
            ]],
            ['Belanja', 'Bidang Pembinaan Kemasyarakatan', [
                'Pembinaan Kegiatan Keagamaan' => 20_000_000,
                'Pembinaan Karang Taruna dan Olahraga' => 15_000_000,
                'Operasional Perlindungan Masyarakat (Linmas)' => 18_000_000,
            ]],
            ['Belanja', 'Bidang Pemberdayaan Masyarakat', [
                'Pelatihan Kewirausahaan UMKM' => 25_000_000,
                'Bantuan Bibit dan Pupuk untuk Kelompok Tani' => 40_000_000,
                'Peningkatan Kapasitas Kader Posyandu' => 12_000_000,
            ]],
            ['Belanja', 'Bidang Penanggulangan Bencana, Keadaan Darurat dan Mendesak', [
                'BLT Dana Desa (15 KPM x Rp300.000 x 12 bulan)' => 54_000_000,
                'Penanggulangan Bencana Alam' => 20_000_000,
            ]],
            ['Pembiayaan', 'Penerimaan Pembiayaan', [
                'SILPA Tahun Sebelumnya' => 85_000_000,
            ]],
            ['Pembiayaan', 'Pengeluaran Pembiayaan', [
                'Penyertaan Modal BUMDes' => 50_000_000,
            ]],
        ];

        // tahun => [faktor sisi pemasukan, faktor sisi pengeluaran]; faktor pengeluaran <= pemasukan
        // agar batas anggaran belanja tetap terpenuhi di setiap tahun
        $faktor = [2024 => [0.84, 0.82], 2025 => [0.92, 0.90], 2026 => [1, 1]];

        foreach ($faktor as $tahun => [$fMasuk, $fKeluar]) {
            foreach ($apbdes as [$jenis, $nama, $items]) {
                $keluar = $jenis === 'Belanja' || str_contains(strtolower($nama), 'pengeluaran');
                $kelompok = Apbs_Kelompok::firstOrCreate(['tahun_anggaran' => $tahun, 'jenis' => $jenis, 'nama_kelompok' => $nama]);
                foreach ($items as $uraian => $anggaran) {
                    Apbs_Items::updateOrCreate(
                        ['kelompok_id' => $kelompok->id, 'uraian' => $uraian],
                        // dibulatkan ke ratusan ribu agar terlihat seperti angka anggaran sungguhan
                        ['anggaran' => round($anggaran * ($keluar ? $fKeluar : $fMasuk) / 100_000) * 100_000, 'is_published' => true]
                    );
                }
            }
        }
    }
}
