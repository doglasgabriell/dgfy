<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Playlist extends Model
{
    protected $fillable = [
        'type',
        'title',
        'duration_seconds',
        'songs_quantity'
    ];

    protected function songs() {
        return $this->belongsToMany(Song::class);
    }

    protected function user() {
        return $this->belongsTo(User::class);
    }
}
