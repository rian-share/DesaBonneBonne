<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IndeksDimensi extends Model
{
    protected $table = 'indeks_dimensi';
    protected $guarded = [];
    public $incrementing = false;
    public $timestamps = false;

    public function subDimensi()
    {
        return $this->hasMany(IndeksSubDimensi::class, 'dimensi_id')->orderBy('urutan');
    }
}
