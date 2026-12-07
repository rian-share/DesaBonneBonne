<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\PendudukMutations;
use App\Models\PenerimaBansos;
use App\Models\StuntingGizi;
use App\Models\PengajuanSurat;
use App\Models\Pengaduan;
class Penduduk extends Model
{
    protected $table = 'penduduks';
    protected $guarded = ['id'];
    public function penduduk_mutations()
    {
        return $this->hasMany(PendudukMutations::class, 'penduduk_id');
    }
    public function penerima_bansos()
    {
        return $this->hasMany(PenerimaBansos::class, 'penduduk_id');
    }
    public function stunting_gizi()
    {
        return $this->hasMany(StuntingGizi::class, 'penduduk_id');
    }
    public function permintaan_surat(){
        return $this->hasMany(PengajuanSurat::class, 'penduduk_id');
    }
    public function pengaduan(){
        return $this->hasMany(Pengaduan::class, 'penduduk_id');
    }
}
