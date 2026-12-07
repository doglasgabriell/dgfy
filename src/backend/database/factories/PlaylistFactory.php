<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class PlaylistFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id'          => User::factory(),
            'type'             => fake()->randomElement(['playlist', 'favorites']), // ajuste aos seus valores
            'title'            => fake()->words(3, true),
            'duration_seconds' => 0, // recalculado no seeder
            'songs_quantity'   => 0, // recalculado no seeder
        ];
    }
}