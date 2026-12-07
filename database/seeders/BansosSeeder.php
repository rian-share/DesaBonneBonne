<?php

namespace Database\Seeders;

use App\Models\Bansos_Programs;
use App\Models\Penduduk;
use App\Models\PenerimaBansos;
use Illuminate\Database\Seeder;
use RuntimeException;

// Data contoh bansos tahun berjalan: 6 program + penerima dari data KependudukanSeeder.
// Penerima terpusat pada ±10 keluarga prasejahtera (satu KK bisa menerima beberapa program, seperti di lapangan).
// Tanpa angka acak (hasil selalu sama), aman dijalankan ulang, dan jumlah Terdaftar tidak melebihi kuota.
// Sumber dana memakai pilihan yang sama dengan form admin.
class BansosSeeder extends Seeder
{
    public function run(): void
    {
        $kk = Penduduk::query()
            ->whereNotIn('status_mutasi', ['Pindah', 'Meninggal'])
            ->orderBy('no_kk')->orderBy('id')
            ->get()->groupBy('no_kk')->values();
        if ($kk->count() < 20) {
            $this->command?->warn('BansosSeeder butuh minimal 20 KK: jalankan KependudukanSeeder terlebih dahulu.');
            return;
        }
        $lansia = Penduduk::query()
            ->whereNotIn('status_mutasi', ['Pindah', 'Meninggal'])
            ->where('tanggal_lahir', '<=', now()->subYears(60)->toDateString())
            ->orderBy('tanggal_lahir')->get();

        // anggota pertama tiap KK = kepala keluarga (urutan dibuat KependudukanSeeder)
        $kepala = fn(int $i) => $kk[$i]->first();
        // PKH umumnya diterima atas nama ibu/pengurus keluarga
        $ibu = fn(int $i) => $kk[$i]->firstWhere('jenis_kelamin', 'P') ?? $kk[$i]->first();
        $orangTua = fn(int $i) => $lansia[$i] ?? null;

        // [nama, sumber dana, kuota, pemilih penerima, alasan, [[indeks, status], ...]]
        $rencana = [
            ['BLT Dana Desa', 'APBDes', 6, $kepala, 'Kehilangan mata pencaharian dan penghasilan di bawah UMP',
                [[0, 'Terdaftar'], [3, 'Terdaftar'], [7, 'Terdaftar'], [11, 'Terdaftar'], [16, 'Terdaftar'], [15, 'Layak'], [18, 'DiTolak']]],
            ['Program Keluarga Harapan (PKH)', 'APBN (Kemensos)', 5, $ibu, 'Memiliki balita dan ibu menyusui dalam satu KK',
                [[1, 'Terdaftar'], [3, 'Terdaftar'], [5, 'Terdaftar'], [7, 'Terdaftar'], [11, 'Terdaftar'], [13, 'Usulan']]],
            ['Bantuan Pangan Non Tunai (BPNT)', 'APBN (Kemensos)', 6, $kepala, 'Kepala keluarga bekerja sebagai buruh harian lepas',
                [[0, 'Terdaftar'], [1, 'Terdaftar'], [5, 'Terdaftar'], [8, 'Terdaftar'], [13, 'Terdaftar'], [16, 'Usulan'], [19, 'DiTolak']]],
            ['Bedah Rumah Tidak Layak Huni (RTLH)', 'APBD Kabupaten', 2, $kepala, 'Kondisi rumah tidak layak huni (dinding papan, atap bocor)',
                [[8, 'Terdaftar'], [16, 'Terdaftar'], [5, 'Layak']]],
            ['BPJS PBI Jaminan Kesehatan', 'APBN (Kemensos)', 8, $kepala, 'Tidak mampu membayar iuran BPJS Kesehatan mandiri',
                [[0, 'Terdaftar'], [1, 'Terdaftar'], [3, 'Terdaftar'], [5, 'Terdaftar'], [8, 'Terdaftar'], [11, 'Terdaftar'], [13, 'Terdaftar'], [15, 'Usulan']]],
            ['Bantuan Sosial Lansia', 'APBD Provinsi', 3, $orangTua, 'Lansia tanpa penghasilan tetap',
                [[0, 'Terdaftar'], [1, 'Terdaftar']]],
        ];

        foreach ($rencana as [$nama, $sumber, $kuota, $pilih, $alasan, $daftar]) {
            $terdaftar = collect($daftar)->where(1, 'Terdaftar')->count();
            if ($terdaftar > $kuota) throw new RuntimeException("Penerima Terdaftar $nama ($terdaftar) melebihi kuota $kuota");

            $program = Bansos_Programs::updateOrCreate(
                ['nama_program' => $nama],
                ['sumber_dana' => $sumber, 'tahun' => now()->year, 'kuota' => $kuota]
            );
            foreach ($daftar as $urut => [$i, $status]) {
                if (!$orang = $pilih($i)) continue;
                PenerimaBansos::updateOrCreate(
                    ['bansos_program_id' => $program->id, 'penduduk_id' => $orang->id],
                    [
                        'skor_kelayakan' => match ($status) { 'DiTolak' => 41, 'Usulan' => 64, 'Layak' => 72, default => 92 - $urut * 3 },
                        'alasan_usulan' => $alasan,
                        'status_penerima' => $status,
                    ]
                );
            }
        }
    }
}
