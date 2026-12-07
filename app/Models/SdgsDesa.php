<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;

class SdgsDesa extends Model
{
    protected $table = 'sdgs_desa';
    protected $guarded = ['id'];

    protected $casts = [
        'skor' => 'array',
        'skor_total' => 'float',
        'tanggal_pemutakhiran' => 'date:Y-m-d',
    ];

    // 18 tujuan SDGs Desa (Permendesa PDTT No. 13 Tahun 2020); nomor = gambar public/img/SDGS{nomor}.webp
    public const TUJUAN = [
        1 => 'Desa Tanpa Kemiskinan',
        2 => 'Desa Tanpa Kelaparan',
        3 => 'Desa Sehat dan Sejahtera',
        4 => 'Pendidikan Desa Berkualitas',
        5 => 'Keterlibatan Perempuan Desa',
        6 => 'Desa Layak Air Bersih dan Sanitasi',
        7 => 'Desa Berenergi Bersih dan Terbarukan',
        8 => 'Pertumbuhan Ekonomi Desa Merata',
        9 => 'Infrastruktur dan Inovasi Desa Sesuai Kebutuhan',
        10 => 'Desa Tanpa Kesenjangan',
        11 => 'Kawasan Permukiman Desa Aman dan Nyaman',
        12 => 'Konsumsi dan Produksi Desa Sadar Lingkungan',
        13 => 'Desa Tanggap Perubahan Iklim',
        14 => 'Desa Peduli Lingkungan Laut',
        15 => 'Desa Peduli Lingkungan Darat',
        16 => 'Desa Damai Berkeadilan',
        17 => 'Kemitraan untuk Pembangunan Desa',
        18 => 'Kelembagaan Desa Dinamis dan Budaya Desa Adaptif',
    ];

    // data halaman publik: per tahun (urut naik) lengkap dengan nama tiap tujuan
    public static function rekapPublik(): Collection
    {
        return static::query()->orderBy('tahun')->get()->map(fn($s) => [
            'tahun' => $s->tahun,
            'skor_total' => $s->skor_total,
            'tanggal_pemutakhiran' => $s->tanggal_pemutakhiran?->format('Y-m-d'),
            'tujuan' => collect(static::TUJUAN)->map(fn($nama, $no) => [
                'no' => $no,
                'nama' => $nama,
                'skor' => (float) ($s->skor[$no] ?? 0),
            ])->values(),
        ]);
    }
}
