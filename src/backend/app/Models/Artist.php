<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Artist extends Model
{
    protected $fillable = [
        'name',
        'monthly_listeners'
    ];

    protected function albums() {
        return $this->hasMany(Album::class);
    }

    protected function genre() {
        return $this->belongsTo(Genre::class);
    }
}
