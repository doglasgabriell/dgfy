<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Artist extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'genre_id',
        'monthly_listeners'
    ];

    public function albums() {
        return $this->hasMany(Album::class);
    }

    public function genre() {
        return $this->belongsTo(Genre::class);
    }
}
