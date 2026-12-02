<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Song extends Model
{
    protected $fillable = [
        'title',
        'duration_seconds',
        'is_explicit',
        'track_number',
        'audio_path',
        'description',
    ];

    protected function genre() {
        return $this->belongsTo(Genre::class);
    }

    protected function album() {
        return $this->belongsTo(Album::class);
    }
}
