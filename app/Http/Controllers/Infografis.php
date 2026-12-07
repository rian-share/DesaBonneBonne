<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Bansos_Programs;
use App\Models\PenerimaBansos;
use Inertia\Inertia;
use App\Models\SdgsDesa;
use App\Models\IndeksDesa;
use App\Models\IndeksDimensi;
use App\Models\IndeksStatus;
use App\Models\Penduduk;
use App\Models\Apbs_Kelompok;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class Infografis extends Controller
{
    public function infografisPenduduk()
    {
        return Inertia::render('infografis/Penduduk/penduduk', [
            'statistik' => Inertia::defer(fn() => $this->statistikPenduduk(), 'penduduk'),
        ]);
    }

    // Hanya angka agregat (nama/NIK tidak dikirim); warga pindah/meninggal tidak dihitung, sama dengan beranda & admin
    private function statistikPenduduk(): array
    {
        $warga = Penduduk::whereNotIn('status_mutasi', ['Pindah', 'Meninggal'])
            ->get(['no_kk', 'jenis_kelamin', 'tanggal_lahir', 'agama', 'pekerjaan', 'status_pernikahan', 'dusun'])
            ->map(fn($p) => [...$p->toArray(), 'umur' => Carbon::parse($p->tanggal_lahir)->age]);

        // daftar [label, jumlah] (bukan objek) agar urutan tetap sama di JavaScript
        $daftar = fn(Collection $hitung) => $hitung->map(fn($n, $label) => ['label' => $label, 'jumlah' => $n])->values();
        $isi = fn($v) => trim((string) $v) ?: 'Tidak Diisi';
        $perGender = fn(Collection $c) => ['L' => $c->where('jenis_kelamin', 'L')->count(), 'P' => $c->where('jenis_kelamin', 'P')->count()];

        // kelompok umur 5 tahunan: 0-4 ... 80-84, 85+
        $umur = collect(range(0, 85, 5))->map(function ($awal) use ($warga, $perGender) {
            $kelompok = $warga->filter(fn($w) => $awal === 85 ? $w['umur'] >= 85 : $w['umur'] >= $awal && $w['umur'] <= $awal + 4);
            return ['label' => $awal === 85 ? '85+' : $awal . '-' . ($awal + 4), ...$perGender($kelompok)];
        });

        // UU Pemilu: berumur 17 tahun ke atas atau sudah/pernah kawin
        [$wajib, $bukan] = $warga->partition(fn($w) => $w['umur'] >= 17 || $w['status_pernikahan'] !== 'Belum Menikah');

        $perkawinan = collect(['Belum Menikah', 'Menikah', 'Cerai Hidup', 'Cerai Mati'])
            ->mapWithKeys(fn($s) => [$s => $warga->where('status_pernikahan', $s)->count()]);

        return [
            'ringkasan' => ['total' => $warga->count(), 'kepala_keluarga' => $warga->unique('no_kk')->count(), ...$perGender($warga)],
            'umur' => $umur,
            'dusun' => $daftar($warga->countBy(fn($w) => $w['dusun'] ? ucfirst($w['dusun']) : 'Tidak Diisi')->sortDesc()),
            'pekerjaan' => $daftar($warga->countBy(fn($w) => $isi($w['pekerjaan']))->sortDesc()),
            'wajib_pilih' => ['wajib' => $perGender($wajib), 'bukan' => $perGender($bukan)],
            'perkawinan' => $daftar($perkawinan),
            'agama' => $daftar($warga->countBy(fn($w) => $isi($w['agama']))->sortDesc()),
        ];
    }

    public function infografisApbs()
    {
        return Inertia::render('infografis/Apbs/apbs', [
            // semua tahun sekaligus (datanya kecil) agar ganti tahun di halaman tidak perlu memuat ulang
            'apbdes' => Inertia::defer(fn() => Apbs_Kelompok::rekapPublik(), 'apbs'),
        ]);
    }

    public function infografisBansos()
    {
        return Inertia::render('infografis/Bansos/bansos', [
            'bansos' => Inertia::defer(fn() => Bansos_Programs::rekapPublik(), 'bansos'),
        ]);
    }

    // cek mandiri lewat NIK: hanya program yang sudah ditetapkan (Terdaftar), nama disamarkan.
    // Pesan "tidak ditemukan" sama untuk NIK bukan warga & warga bukan penerima agar tidak membocorkan data kependudukan.
    public function cekPenerimaBansos(Request $r)
    {
        $nik = $r->validate(['nik' => 'required|digits:16'], [
            'nik.required' => 'NIK wajib diisi.',
            'nik.digits' => 'NIK harus 16 digit angka.',
        ])['nik'];

        $penduduk = Penduduk::query()->where('nik', $nik)->first(['id', 'nama_lengkap', 'dusun']);
        $program = $penduduk
            ? PenerimaBansos::query()
                ->where('penduduk_id', $penduduk->id)
                ->where('status_penerima', 'Terdaftar')
                ->with('bansos_program:id,nama_program,sumber_dana,tahun')
                ->get()->pluck('bansos_program')->filter()
                ->sortByDesc('tahun')->values()
                ->map->only(['nama_program', 'sumber_dana', 'tahun'])
            : collect();

        if ($program->isEmpty()) {
            return back()->with('flash', ['status' => false, 'message' => 'NIK tersebut tidak tercatat sebagai penerima bansos yang sudah ditetapkan.']);
        }
        return back()->with('flash', [
            'status' => true,
            'message' => 'Data penerima bansos ditemukan',
            'data_bansos' => ['nama' => self::samarkanNama($penduduk->nama_lengkap), 'dusun' => $penduduk->dusun, 'program' => $program],
        ]);
    }

    // "Rahmat Hidayat" -> "Ra*** Hi***" (panjang asli tidak terlihat)
    private static function samarkanNama(string $nama): string
    {
        return collect(preg_split('/\s+/', trim($nama)))->map(fn($k) => mb_substr($k, 0, 2) . '***')->implode(' ');
    }

    public function infografisIndeksDesa()
    {
        // bentuk data sama dengan halaman admin Indeks Desa agar perhitungan di frontend identik
        return Inertia::render('infografis/IndeksDesa/indeksDesa', [
            'indeksDesa' => Inertia::defer(fn() => IndeksDesa::denganSkor(), 'indeks'),
            'dimensi' => Inertia::defer(fn() => IndeksDimensi::query()->with('subDimensi')->orderBy('urutan')->get(), 'indeks'),
            'status' => Inertia::defer(fn() => IndeksStatus::query()->orderBy('peringkat')->get(), 'indeks'),
        ]);
    }

    public function infografisSdgs()
    {
        return Inertia::render('infografis/Sdgs/sdgs', [
            // diisi admin dari dashboard SDGs Desa Kemendesa (dulu diambil otomatis dari SID Kemendesa, kini diblokir)
            'sdgs' => Inertia::defer(fn() => SdgsDesa::rekapPublik(), 'sdgs'),
        ]);
    }
}
