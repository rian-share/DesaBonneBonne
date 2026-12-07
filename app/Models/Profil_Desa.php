<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profil_Desa extends Model
{
    protected $table = 'profil_desa';
    protected $fillable = [
        'key',
        'data_value'
    ];
    protected $casts = [
        'data_value' => 'array'
    ];
}
