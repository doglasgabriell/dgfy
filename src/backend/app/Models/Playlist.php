<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Playlist extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $fillable = [
        'type',
        'title',
        'user_id',
        'duration_seconds',
        'songs_quantity'
    ];

    public function songs()
    {
        return $this->belongsToMany(Song::class, "playlist_song")
            ->withPivot('position')
            ->withTimestamps()
            ->orderByPivot('position');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
