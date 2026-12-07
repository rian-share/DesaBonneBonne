<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Penduduk;

class StuntingGizi extends Model
{
    protected $table = 'gizi_stunting';
    protected $guarded = ['id'];
    public function penduduk()
    {
        return $this->belongsTo(Penduduk::class, 'penduduk_id');
    }
    const UPDATED_AT = null;
}
