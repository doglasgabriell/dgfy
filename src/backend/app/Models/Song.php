<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute as CastsAttribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;

class Song extends Model
{
    use HasFactory;
    protected $appends = ['duration_formatted'];

    protected $casts = ['is_explicit' => 'boolean'];

    protected $fillable = [
        'title',
        'duration_seconds',
        'is_explicit',
        'track_number',
        'audio_path',
        'description',
        'album_id',
        'genre_id'
    ];

    public function genre()
    {
        return $this->belongsTo(Genre::class);
    }

    public function album()
    {
        return $this->belongsTo(Album::class);
    }

        public function playlists()
    {
        return $this->belongsToMany(Playlist::class, "playlist_song");
    }

    protected function durationFormatted(): CastsAttribute
    {
        return CastsAttribute::make(
            get: fn() => sprintf("%02d:%02d", intdiv($this->duration_seconds, 60), (int) $this->duration_seconds % 60)
        );
    }
    protected function title(): CastsAttribute
    {
        return CastsAttribute::make(
            set: fn(string $value ) => Str::title($value),
        );
    } 
}
