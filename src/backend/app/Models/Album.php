<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Album extends Model
{
    use SoftDeletes;
    
    protected $fillable = [
        'title',
        'release_year',
        'cover_image',
        'artist_id'
    ];

    protected function artist() {
        return $this->belongsTo(Artist::class);
    }

    protected function songs() {
        return $this->hasMany(Song::class);
    }
}
