<?php

namespace Database\Seeders;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Genre;
use App\Models\Playlist;
use App\Models\Song;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name'     => 'Admin',
            'email'    => 'admin@dgfy.com',
            'password' => bcrypt('123456'),
        ]);

        $users = User::factory(5)->create();

        // Gêneros
        $genres = Genre::factory(5)->create();

        $songs = collect();

        foreach ($genres as $genre) {
            Artist::factory(2)
                ->for($genre)
                ->create()
                ->each(function (Artist $artist) use ($genre, &$songs) {
                    Album::factory(2)
                        ->for($artist)
                        ->create()
                        ->each(function (Album $album) use ($genre, &$songs) {
                            $created = Song::factory(5)
                                ->for($album)
                                ->for($genre)
                                ->create();

                            $songs = $songs->merge($created);
                        });
                });
        }

        foreach ($users as $user) {
            Playlist::factory(2)
                ->for($user)
                ->create()
                ->each(function (Playlist $playlist) use ($songs) {
                    $picked = $songs->random(rand(3, 8));

                    foreach ($picked->values() as $i => $song) {
                        $playlist->songs()->attach($song->id, ['position' => $i + 1]);
                    }

                    $playlist->update([
                        'songs_quantity'   => $picked->count(),
                        'duration_seconds' => $picked->sum('duration_seconds'),
                    ]);
                });
        }
    }
}
