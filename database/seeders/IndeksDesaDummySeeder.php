<?php

namespace Database\Seeders;

use App\Models\IndeksDesa;
use App\Models\IndeksStatus;
use App\Models\IndeksSubDimensi;
use Illuminate\Database\Seeder;
use RuntimeException;

/**
 * Data contoh Indeks Desa TA 2024-2026 (bukan data resmi Kemendes PDTT).
 * Data master (dimensi, sub-dimensi, status) tetap diisi oleh IndeksDesaSeeder, yang dipanggil lebih dulu.
 * Aman dijalankan ulang (updateOrCreate per tahun + sync skor).
 * php artisan db:seed --class=IndeksDesaDummySeeder
 */
class IndeksDesaDummySeeder extends Seeder
{
    public function run(): void
    {
        $this->call(IndeksDesaSeeder::class);

        // skor per sub-dimensi (id 1-13, urutan sesuai IndeksDesaSeeder), tidak boleh melebihi skor maksimalnya
        $data = [
            2024 => [28, 62, 15, 40, 11, 22, 58, 38, 14, 12, 17, 22, 26], // 365/635 → 57,48 Berkembang
            2025 => [31, 70, 17, 45, 13, 25, 68, 42, 16, 14, 19, 25, 30], // 415/635 → 65,35 Berkembang
            2026 => [35, 80, 20, 52, 15, 29, 82, 48, 19, 16, 23, 28, 35], // 482/635 → 75,91 Maju
        ];
        $maks = IndeksSubDimensi::query()->orderBy('id')->pluck('skor_maks_default', 'id');

        foreach ($data as $tahun => $daftarSkor) {
            $skor = $maks->keys()->combine($daftarSkor);
            foreach ($skor as $id => $s) {
                if ($s > $maks[$id]) throw new RuntimeException("Skor sub-dimensi $id tahun $tahun melebihi maksimal {$maks[$id]}.");
            }

            // rumus & status sama dengan form admin
            $nilai = IndeksDesa::hitungNilai($skor->sum(), $maks->sum());
            $indeks = IndeksDesa::updateOrCreate(['tahun' => $tahun], [
                'nilai_indeks' => $nilai,
                'status_id' => IndeksStatus::untukNilai($nilai)->id,
                'tanggal_pemutakhiran' => "$tahun-10-15",
            ]);
            $indeks->subDimensi()->sync($skor->map(fn($s, $id) => ['skor' => $s, 'skor_maks' => $maks[$id]]));
        }
    }
}
