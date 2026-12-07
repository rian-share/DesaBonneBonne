<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Penduduk;
use App\Models\User;
class Pengaduan extends Model
{
    protected $table = 'pengaduan';
    protected $guarded = ['id'];
    public function penduduk(){
        return $this->belongsTo(Penduduk::class, 'penduduk_id');
    }
    public function admin(){
        return $this->belongsTo(User::class, 'responded_by');
    }
}
