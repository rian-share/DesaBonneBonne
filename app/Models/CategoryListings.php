<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Listing;
class CategoryListings extends Model
{
    protected $table = 'categories_listing';
    protected $guarded = ['id'];
    public function listings (){
        return $this->hasMany(Listing::class, 'category_id');
    }
}
