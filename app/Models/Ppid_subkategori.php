<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Ppid_documents;

class Ppid_subkategori extends Model
{
    protected $table = 'ppid_sub_kategoris';
    protected $guarded = ['id'];
    public function ppid_document()
    {
        return $this->hasMany(Ppid_documents::class, 'ppid_sub_kategori_id');
    }
}
