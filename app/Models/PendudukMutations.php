<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Penduduk;

class PendudukMutations extends Model
{
    protected $table = 'penduduk_mutations';
    protected $guarded = ['id'];
    const UPDATED_AT = null;
    public function penduduk()
    {
        return $this->belongsTo(Penduduk::class, 'penduduk_id');
    }
    
}
