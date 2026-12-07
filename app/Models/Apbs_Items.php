<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Apbs_Kelompok;
class Apbs_Items extends Model
{
    protected $table = 'apbdes_items';
    protected $guarded = ['id'];

    public function kelompok(){
        return $this->belongsTo(Apbs_Kelompok::class,'kelompok_id');
    }
}
