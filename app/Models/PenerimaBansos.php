<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Bansos_Programs;
use App\Models\Penduduk;
class PenerimaBansos extends Model
{
    protected $table = 'bansos_beneficiaries';
    protected $guarded = ['id'];

    public function bansos_program()
    {
        return $this->belongsTo(Bansos_Programs::class, 'bansos_program_id');
    }

    public function penduduk() {
        return $this->belongsTo(Penduduk::class, 'penduduk_id');
    }
}
