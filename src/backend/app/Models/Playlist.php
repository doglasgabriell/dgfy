<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Playlist extends Model
{
    use SoftDeletes;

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
