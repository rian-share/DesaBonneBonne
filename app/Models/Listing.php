<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\CategoryListings;
class Listing extends Model
{
    protected $table = 'listings';
    protected $guarded = ['id'];
    protected $casts = [
        'foto_json' => 'array'
    ];
    const UPDATED_AT = null;
    public function kategori() {
        return $this->belongsTo(CategoryListings::class, 'category_id');
    }
    

}
