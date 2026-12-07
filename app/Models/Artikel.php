<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
class Artikel extends Model
{
    protected $table = 'artikel';
    protected $guarded = ['id'];
    
    public function user(){
        return $this->belongsTo(User::class, 'penulis_id');
    }
}
