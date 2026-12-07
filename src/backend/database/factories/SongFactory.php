<?php

namespace Database\Factories;

use App\Models\Album;
use App\Models\Genre;
use Illuminate\Database\Eloquent\Factories\Factory;

class SongFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title'            => fake()->sentence(3),
            'duration_seconds' => fake()->numberBetween(90, 420),
            'is_explicit'      => fake()->boolean(20),
            'track_number'     => fake()->numberBetween(1, 15),
            'audio_path'       => null, // sem arquivo real
            'description'      => fake()->sentence(),
            'album_id'         => Album::factory(),
            'genre_id'         => Genre::factory(),
        ];
    }
}