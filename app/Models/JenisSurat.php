<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JenisSurat extends Model
{
    protected $table = 'jenis_surat';
    protected $guarded = ['id'];
    protected $casts = [
        'persyaratan_json' => 'array',
        'form_schema_json' => 'array',
        'is_active'        => 'boolean',
    ];
}
