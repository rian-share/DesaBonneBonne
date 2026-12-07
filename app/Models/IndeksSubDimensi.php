<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IndeksSubDimensi extends Model
{
    protected $table = 'indeks_sub_dimensi';
    protected $guarded = [];
    public $incrementing = false;
    public $timestamps = false;

    public function dimensi()
    {
        return $this->belongsTo(IndeksDimensi::class, 'dimensi_id');
    }
}
