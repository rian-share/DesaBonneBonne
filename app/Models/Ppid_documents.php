<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Ppid_subkategori;
class Ppid_documents extends Model
{
    protected $table = 'ppid_documents';
    protected $guarded = ['id'];
    public function ppid_subkategoris(){
        return $this->belongsTo(Ppid_subkategori::class,'ppid_sub_kategori_id');
    }
}
