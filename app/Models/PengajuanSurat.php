<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Penduduk;
use App\Models\JenisSurat;
use App\Models\User;
use Illuminate\Notifications\Notifiable;

class PengajuanSurat extends Model
{
    use Notifiable;
    protected $table = 'pengajuan_surat';
    protected $guarded = ['id'];
    protected $casts = [
        'dokumen_syarat_json' => 'array',
        'form_data_json' => 'array'
    ];
    public function penduduk(){
        return $this->belongsTo(Penduduk::class, 'penduduk_id');
    }
    public function pemohon(){
        return $this->belongsTo(Penduduk::class, 'pemohon_penduduk_id');
    }
    public function jenis_surat(){
        return $this->belongsTo(JenisSurat::class,'jenis_surat_id');
    }
    public function paraf_user(){
        return $this->belongsTo(User::class, 'paraf_by_user_id','id');
    }
    public function penanda_tangan(){
        return $this->belongsTo(User::class, 'signed_by_user_id', 'id');
    }
}
