<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;
use App\Models\Apbs_Items;

class Apbs_Kelompok extends Model
{
    protected $table = 'apbdes_kelompoks';
    protected $guarded = ['id'];

    public function items(){
        return $this->hasMany(Apbs_Items::class, 'kelompok_id');
    }

    // aturan sama dengan admin (features/apbs/hooks/kalkulasiDana.js):
    // kelompok Pembiayaan yang namanya mengandung "pengeluaran" = pengeluaran pembiayaan, selainnya penerimaan
    public static function isPengeluaran(string $namaKelompok): bool
    {
        return str_contains(strtolower($namaKelompok), 'pengeluaran');
    }

    // Rekap APBDes untuk halaman publik (beranda & infografis), per tahun anggaran (urut naik).
    // Hanya rincian yang dipublikasikan; kelompok tanpa rincian terbit tidak ditampilkan,
    // tahun tanpa satu pun rincian terbit juga tidak ditampilkan.
    public static function rekapPublik(): Collection
    {
        return static::with(['items' => fn($q) => $q->where('is_published', true)->orderBy('id')->select(['id', 'kelompok_id', 'uraian', 'anggaran'])])
            ->orderBy('tahun_anggaran')
            ->orderBy('id')
            ->get()
            ->groupBy('tahun_anggaran')
            ->map(function ($kelompok, $tahun) {
                $rincian = $kelompok->filter(fn($k) => $k->items->isNotEmpty())->map(fn($k) => [
                    'nama' => $k->nama_kelompok,
                    'jenis' => $k->jenis === 'Pembiayaan' ? (static::isPengeluaran($k->nama_kelompok) ? 'Pengeluaran' : 'Penerimaan') : $k->jenis,
                    'total' => (float) $k->items->sum('anggaran'),
                    'items' => $k->items->map(fn($i) => ['uraian' => $i->uraian, 'anggaran' => (float) $i->anggaran])->values(),
                ])->values();

                $jumlah = fn($jenis) => (float) $rincian->where('jenis', $jenis)->sum('total');
                $ringkasan = [
                    'tahun' => (int) $tahun,
                    'pendapatan' => $jumlah('Pendapatan'),
                    'belanja' => $jumlah('Belanja'),
                    'penerimaan' => $jumlah('Penerimaan'),
                    'pengeluaran' => $jumlah('Pengeluaran'),
                ];
                $ringkasan['surplus_defisit'] = ($ringkasan['pendapatan'] + $ringkasan['penerimaan']) - ($ringkasan['belanja'] + $ringkasan['pengeluaran']);

                return ['ringkasan' => $ringkasan, 'rincian' => $rincian];
            })
            ->filter(fn($t) => $t['rincian']->isNotEmpty())
            ->values();
    }
}
