<?php

namespace Database\Seeders;

use App\Models\Penduduk;
use App\Models\PendudukMutations;
use App\Models\StuntingGizi;
use App\Services\whoZscors;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

// Data dummy modul Kependudukan: penduduk, mutasi, serta data posyandu (stunting/gizi).
// Program & penerima bansos ada di BansosSeeder (dipanggil di akhir).
// Jalankan: php artisan db:seed --class=KependudukanSeeder
// Acak dengan seed tetap + tanggal acuan tetap, jadi hasilnya selalu sama dan aman dijalankan ulang tanpa duplikat.
class KependudukanSeeder extends Seeder
{
    private const ACUAN = '2026-11-01';

    private array $namaLaki = ['Muhammad Arsyad', 'Abdul Rahman', 'Syamsuddin', 'Muh. Ilham', 'Basri', 'Hamzah', 'Ridwan', 'Sudirman', 'Jufri', 'Hasanuddin', 'Amiruddin', 'Rusli', 'Akbar', 'Fadli', 'Irfan', 'Nasrullah', 'Haris', 'Andi Baso', 'Kamaruddin', 'Rahmat'];
    private array $namaPerempuan = ['Nurhayati', 'Hasnawati', 'Sitti Aisyah', 'Rahmawati', 'Nurul Hikmah', 'Kartini', 'Halijah', 'Mardiana', 'Suriani', 'Fatmawati', 'Hasriani', 'Musdalifah', 'Nurlina', 'Rosmiati', 'Sitti Hajar', 'Wahyuni', 'Asmawati', 'Herlina', 'Nur Afni', 'Jumriah'];
    private array $pekerjaanKepala = ['Petani', 'Petani', 'Pekebun', 'Nelayan', 'Wiraswasta', 'Pedagang', 'Buruh Harian Lepas', 'Sopir', 'PNS', 'Guru Honorer'];
    private array $pekerjaanIstri = ['Ibu Rumah Tangga', 'Ibu Rumah Tangga', 'Ibu Rumah Tangga', 'Petani', 'Pedagang', 'Guru Honorer', 'Penjahit'];
    private array $tempatLahir = ['Polewali Mandar', 'Polewali Mandar', 'Polewali Mandar', 'Majene', 'Mamasa', 'Pinrang', 'Makassar'];

    private int $urut = 0;

    public function run(): void
    {
        mt_srand(2026);
        $acuan = Carbon::parse(self::ACUAN);
        $daftarDusun = ['Bonne-Bonne', 'Massanra', 'Pullipe', 'Lampa'];
        $kepalaKeluarga = $balita = $dewasaMuda = $lansia = [];

        // ===== Penduduk: 20 KK =====
        for ($k = 1; $k <= 20; $k++) {
            $dusun = $daftarDusun[$k % 4];
            $rtRw = sprintf('%03d/%03d', mt_rand(1, 4), ($k % 4) + 1);
            $kk = [
                'no_kk' => '7604052026' . (900000 + $k),
                'dusun' => $dusun,
                'rt_rw' => $rtRw,
                'alamat' => "Dusun {$dusun}, RT/RW {$rtRw}, Desa Bonne-bonne",
                'agama' => $k % 9 === 0 ? 'Kristen' : 'Islam',
                // 3 KK terakhir: keluarga pendatang
                'status_penduduk' => $k > 17 ? 'Sementara' : 'Tetap',
            ];

            // KK genap = keluarga muda yang punya balita (untuk data posyandu)
            $punyaBalita = $k % 2 === 0;
            $umurKepala = $punyaBalita ? mt_rand(24, 40) : mt_rand(35, 62);
            $kepalaKeluarga[$k] = $this->buatPenduduk($kk, $this->pilih($this->namaLaki), 'L', $this->lahir($acuan, $umurKepala), 'Menikah', $this->pilih($this->pekerjaanKepala));
            $this->buatPenduduk($kk, $this->pilih($this->namaPerempuan), 'P', $this->lahir($acuan, max(20, $umurKepala - mt_rand(0, 6))), 'Menikah', $this->pilih($this->pekerjaanIstri));

            $jumlahAnak = mt_rand(1, 3);
            for ($a = 0; $a < $jumlahAnak; $a++) {
                $isBalita = $punyaBalita && $a === 0;
                $tglLahir = $isBalita
                    ? $acuan->copy()->subMonths(mt_rand(4, 56))->subDays(mt_rand(0, 27))
                    : $this->lahir($acuan, mt_rand(5, max(5, $umurKepala - 22)));
                $umur = (int) $tglLahir->diffInYears($acuan);
                $jk = mt_rand(0, 1) ? 'L' : 'P';
                $pekerjaan = $umur < 5 ? null : ($umur <= 22 ? 'Pelajar/Mahasiswa' : $this->pilih($this->pekerjaanKepala));
                $anak = $this->buatPenduduk($kk, $this->pilih($jk === 'L' ? $this->namaLaki : $this->namaPerempuan), $jk, $tglLahir, 'Belum Menikah', $pekerjaan, 'Polewali Mandar');

                if ($isBalita) $balita[] = $anak;
                elseif ($umur >= 19) $dewasaMuda[] = $anak;
            }

            // tiap 5 KK ada orang tua lansia yang ikut tinggal
            if ($k % 5 === 0) {
                $jk = $k % 10 === 0 ? 'L' : 'P';
                $lansia[] = $this->buatPenduduk($kk, $this->pilih($jk === 'L' ? $this->namaLaki : $this->namaPerempuan), $jk, $this->lahir($acuan, mt_rand(68, 85)), 'Cerai Mati', 'Belum/Tidak Bekerja');
            }
        }

        // ===== Mutasi =====
        $mutasi = [];
        foreach (array_slice($dewasaMuda, 0, 3) as $i => $p) {
            $mutasi[] = [$p, 'Pindah', ['Pindah kerja ke Makassar', 'Ikut suami pindah ke Mamuju', 'Melanjutkan kuliah dan menetap di Makassar'][$i], 20 + $i * 15];
        }
        foreach ([18, 19, 20] as $i => $k) {
            $mutasi[] = [$kepalaKeluarga[$k], 'Datang', ['Pindahan dari Kab. Majene', 'Pindahan dari Kab. Pinrang karena pekerjaan', 'Pindahan dari Kota Makassar'][$i], 60 + $i * 20];
        }
        foreach (array_slice($lansia, 0, 2) as $i => $p) {
            $mutasi[] = [$p, 'Meninggal', ['Meninggal dunia karena sakit (usia lanjut)', 'Meninggal dunia di RSUD Polewali'][$i], 10 + $i * 30];
        }
        foreach ($mutasi as [$p, $jenis, $alasan, $hariLalu]) {
            $p->update(['status_mutasi' => $jenis]);
            PendudukMutations::firstOrCreate(
                ['penduduk_id' => $p->id, 'jenis_mutasi' => $jenis],
                ['alasan' => $alasan, 'tanggal_mutasi' => $acuan->copy()->subDays($hariLalu)->toDateString()]
            );
        }

        // ===== Posyandu: 2 pemeriksaan per balita =====
        $who = new whoZscors();
        // faktor terhadap median: < 0.92 cenderung pendek/sangat pendek, agar status stunting bervariasi
        $faktor = [1.00, 0.97, 0.90, 0.87, 1.02, 0.95, 0.92, 1.01, 0.89, 0.99];
        foreach ($balita as $i => $anak) {
            $lahir = Carbon::parse($anak->tanggal_lahir);
            foreach ([$acuan->copy()->subMonth()->day(10), $acuan->copy()->day(10)] as $tanggal) {
                $usia = (int) $lahir->diffInMonths($tanggal);
                $tinggi = round($this->median([0 => 49.9, 6 => 67.6, 12 => 75.7, 24 => 87.1, 36 => 96.1, 48 => 103.3, 60 => 110.0], $usia) * $faktor[$i % 10], 1);
                $berat = round($this->median([0 => 3.3, 6 => 7.9, 12 => 9.6, 24 => 12.2, 36 => 14.3, 48 => 16.3, 60 => 18.3], $usia) * ($faktor[$i % 10] - 0.04), 1);
                $lingkar = round($this->median([0 => 34.5, 6 => 43.3, 12 => 46.1, 24 => 48.3, 36 => 49.5, 48 => 50.2, 60 => 50.7], $usia), 1);

                // z-score & status dihitung dengan service yang sama seperti LayananAdmin::addStuntingGizi
                $zTbu = $who->calculateTBU($tinggi, $usia, $anak->jenis_kelamin);
                $zBbu = $who->calculateBBU($berat, $usia, $anak->jenis_kelamin);
                $stunting = $who->getStatusStunting($zTbu);
                $gizi = $who->getStatusGizi($zBbu);
                // is_stunted tidak diisi: kolom generated di MySQL, terhitung otomatis dari status_stunting
                $isPmt = in_array($stunting, ['Pendek', 'Sangat Pendek']) || in_array($gizi, ['Gizi Kurang', 'Gizi Buruk']);

                StuntingGizi::updateOrCreate(
                    ['penduduk_id' => $anak->id, 'tanggal_pemeriksaan' => $tanggal->toDateString()],
                    [
                        'usia_bulan' => $usia,
                        'berat_badan' => $berat,
                        'tinggi_badan' => $tinggi,
                        'lingkar_kepala' => $lingkar,
                        'zscore_tb_u' => $zTbu,
                        'zscore_bb_u' => $zBbu,
                        'status_stunting' => $stunting,
                        'status_gizi' => $gizi,
                        'is_pmt' => $isPmt,
                        'catatan_kesehatan' => $isPmt ? 'Perlu pemantauan rutin dan pemberian makanan tambahan (PMT).' : null,
                    ]
                );
            }
        }

        $this->call(BansosSeeder::class);
    }

    private function buatPenduduk(array $kk, string $nama, string $jk, Carbon $lahir, string $statusNikah, ?string $pekerjaan, ?string $tempatLahir = null): Penduduk
    {
        // NIK dummy: kode wilayah 760405 + tgl lahir (perempuan +40, seperti NIK asli) + bulan & tahun + urut berawalan 9
        $nik = '760405' . sprintf('%02d', $lahir->day + ($jk === 'P' ? 40 : 0)) . $lahir->format('my') . sprintf('9%03d', ++$this->urut);
        return Penduduk::firstOrCreate(['nik' => $nik], [
            ...$kk,
            'nama_lengkap' => $nama,
            'jenis_kelamin' => $jk,
            'tempat_lahir' => $tempatLahir ?? $this->pilih($this->tempatLahir),
            'tanggal_lahir' => $lahir->toDateString(),
            'pekerjaan' => $pekerjaan,
            'status_pernikahan' => $statusNikah,
            'status_mutasi' => 'Ada',
        ]);
    }

    private function lahir(Carbon $acuan, int $umur): Carbon
    {
        return $acuan->copy()->subYears($umur)->subDays(mt_rand(0, 364));
    }

    private function pilih(array $daftar): string
    {
        return $daftar[mt_rand(0, count($daftar) - 1)];
    }

    // perkiraan median WHO (interpolasi linear antar titik usia); z-score akhirnya tetap dari whoZscors
    private function median(array $titik, int $usia): float
    {
        $sebelum = null;
        foreach ($titik as $u => $nilai) {
            if ($usia <= $u) {
                if ($sebelum === null) return $nilai;
                [$u0, $n0] = $sebelum;
                return $n0 + ($nilai - $n0) * ($usia - $u0) / ($u - $u0);
            }
            $sebelum = [$u, $nilai];
        }
        return end($titik);
    }
}
