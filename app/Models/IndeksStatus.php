<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IndeksStatus extends Model
{
    protected $table = 'indeks_status';
    protected $guarded = [];
    public $incrementing = false;
    public $timestamps = false;

    protected $casts = [
        'nilai_min' => 'float',
        'nilai_max' => 'float',
    ];

    public static function untukNilai(float $nilai): ?self
    {
        return static::query()
            ->where('nilai_min', '<=', $nilai)
            ->where('nilai_max', '>=', $nilai)
            ->first();
    }
}
