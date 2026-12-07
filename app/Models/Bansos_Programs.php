<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\PenerimaBansos;
use App\Models\Penduduk;
class Bansos_Programs extends Model
{
    protected $table = 'bansos_programs';
    protected $guarded = ['id'];
    
    public function penerima_bansos(){
        return $this->hasMany(PenerimaBansos::class, 'bansos_program_id');
    }

    // Tahun program terbaru yang tidak melebihi tahun berjalan: program tahun depan yang sudah disiapkan admin
    // baru tampil saat tahunnya tiba. Jika semua program berada di tahun depan, pakai tahun terdekat agar tidak kosong.
    public static function tahunAktif(): ?int
    {
        $tahun = static::where('tahun', '<=', now()->year)->max('tahun') ?? static::min('tahun');
        return $tahun ? (int) $tahun : null;
    }

    // Rekap publik program tahun aktif (lihat tahunAktif). Hanya penerima berstatus Terdaftar (sudah ditetapkan) yang dihitung,
    // dan hanya angka agregat yang dikirim: tanpa nama/NIK penerima.
    public static function rekapPublik(): ?array
    {
        $tahun = static::tahunAktif();
        if (!$tahun) return null;

        $program = static::query()
            ->select(['id', 'nama_program', 'sumber_dana', 'kuota'])
            ->where('tahun', $tahun)
            ->withCount(['penerima_bansos as penerima' => fn($q) => $q->where('status_penerima', 'Terdaftar')])
            ->orderByDesc('penerima')->orderBy('nama_program')
            ->get();

        $penerima = PenerimaBansos::query()
            ->where('status_penerima', 'Terdaftar')
            ->whereIn('bansos_program_id', $program->pluck('id'))
            ->with('penduduk:id,no_kk,dusun,jenis_kelamin')
            ->get()->pluck('penduduk')->filter();
        $orang = $penerima->unique('id');
        $kkPenerimaPerDusun = $orang->groupBy('dusun')->map(fn($p) => $p->pluck('no_kk')->unique()->count());

        // pembanding: KK warga yang masih tinggal di desa (filter sama dengan infografis penduduk)
        $warga = Penduduk::query()->whereNotIn('status_mutasi', ['Pindah', 'Meninggal'])->get(['no_kk', 'dusun']);

        return [
            'tahun' => (int) $tahun,
            'total_kk' => $warga->pluck('no_kk')->unique()->count(),
            'kk_penerima' => $orang->pluck('no_kk')->unique()->count(),
            'total_penerima' => $penerima->count(),
            'program' => $program,
            'dusun' => $warga->groupBy('dusun')->map(fn($w, $dusun) => [
                'dusun' => $dusun ?: 'Lainnya',
                'total_kk' => $w->pluck('no_kk')->unique()->count(),
                'kk_penerima' => $kkPenerimaPerDusun[$dusun] ?? 0,
            ])->sortBy('dusun')->values(),
            'jenis_kelamin' => [
                ['label' => 'Laki-laki', 'jumlah' => $orang->where('jenis_kelamin', 'L')->count()],
                ['label' => 'Perempuan', 'jumlah' => $orang->where('jenis_kelamin', 'P')->count()],
            ],
        ];
    }
}
