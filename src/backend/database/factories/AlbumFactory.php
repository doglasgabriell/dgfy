<?php

namespace Database\Factories;

use App\Models\Artist;
use Illuminate\Database\Eloquent\Factories\Factory;

class AlbumFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title'        => fake()->sentence(3),
            'release_year' => fake()->numberBetween(1970, (int) date('Y')),
            'cover_image'  => 'albums/' . fake()->uuid() . '.jpg', // caminho fictício
            'artist_id'    => Artist::factory(),
        ];
    }
}