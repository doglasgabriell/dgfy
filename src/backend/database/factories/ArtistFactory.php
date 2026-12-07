<?php

namespace Database\Factories;

use App\Models\Genre;
use Illuminate\Database\Eloquent\Factories\Factory;

class ArtistFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name'              => fake()->name(),
            'genre_id'          => Genre::factory(),
            'monthly_listeners' => fake()->numberBetween(0, 5_000_000),
        ];
    }
}