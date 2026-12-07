<?php

namespace Database\Seeders;

use App\Models\SdgsDesa;
use Illuminate\Database\Seeder;

// Data dummy SDGs Desa TA 2024-2026. Jalankan: php artisan db:seed --class=SdgsDesaSeeder
// Angka contoh, bukan data resmi Kemendesa; aman dijalankan ulang (updateOrCreate per tahun).
class SdgsDesaSeeder extends Seeder
{
    public function run(): void
    {
        // skor TA 2024 per tujuan 1-18; tahun berikutnya naik sedikit (dibatasi 100)
        $dasar = [38.5, 52.1, 61.4, 47.8, 35.2, 58.9, 42.3, 44.6, 50.7, 31.9, 63.2, 40.1, 36.8, 0, 45.5, 72.4, 28.7, 55.3];
        $kenaikan = [2024 => 0, 2025 => 3.4, 2026 => 6.1];

        foreach ($kenaikan as $tahun => $naik) {
            $skor = [];
            foreach ($dasar as $i => $nilai) {
                // tujuan 14 (laut) tetap 0: desa tidak berada di wilayah pesisir
                $skor[$i + 1] = $nilai == 0 ? 0 : min(100, round($nilai + $naik + ($i % 3) * $naik / 4, 2));
            }
            SdgsDesa::updateOrCreate(['tahun' => $tahun], [
                'skor' => $skor,
                'skor_total' => round(array_sum($skor) / count($skor), 2),
                'tanggal_pemutakhiran' => "$tahun-11-30",
            ]);
        }
    }
}
