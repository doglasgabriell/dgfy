<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Genre extends Model
{
    protected $fillable = [
        'name',
        'description'
    ];

    protected function artists() {
        return $this->hasMany(Artist::class);
    }

    protected function songs() {
        return $this->hasMany(Song::class);
    }
}
