<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IndeksDesa extends Model
{
    protected $table = 'indeks_desa';
    protected $guarded = ['id'];

    protected $casts = [
        'nilai_indeks' => 'float',
    ];

    public function status()
    {
        return $this->belongsTo(IndeksStatus::class, 'status_id');
    }

    // Lampiran Permendesa 9/2024: Indeks Desa = total skor ÷ total skor maksimal (635) × 100%, 2 desimal.
    // Dipakai form admin (IndeksDesaController) & seeder data contoh.
    public static function hitungNilai(int $totalSkor, int $totalMaks): float
    {
        return round($totalSkor * 10000 / $totalMaks) / 100;
    }

    // data per tahun (urut naik) beserta skor tiap sub-dimensi; dipakai halaman admin & infografis publik
    public static function denganSkor()
    {
        return static::query()
            ->with('subDimensi')
            ->orderBy('tahun')
            ->get()
            ->map(fn($v) => [
                ...$v->only(['id', 'tahun', 'nilai_indeks', 'status_id', 'tanggal_pemutakhiran']),
                'skor' => $v->subDimensi->map(fn($s) => [
                    'sub_dimensi_id' => $s->id,
                    'skor' => $s->pivot->skor,
                    'skor_maks' => $s->pivot->skor_maks,
                ]),
            ]);
    }

    // indeks_desa_skor dipakai sebagai pivot, jadi tidak perlu model tersendiri
    public function subDimensi()
    {
        return $this->belongsToMany(IndeksSubDimensi::class, 'indeks_desa_skor', 'indeks_desa_id', 'sub_dimensi_id')
            ->withPivot('skor', 'skor_maks');
    }
}
