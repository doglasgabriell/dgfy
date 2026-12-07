<?php

use App\Http\Controllers\AlbumController;
use App\Http\Controllers\ArtistController;
use App\Http\Controllers\GenreController;
use App\Http\Controllers\PlaylistController;
use App\Http\Controllers\SongController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;



// rotas publicas
Route::post('login', [UserController::class, 'login']);
Route::post('register', [UserController::class, 'store']);

Route::get('songs/{song}', [SongController::class, 'show']);
Route::get('songs', [SongController::class, 'index']);

Route::get('albums/{id}', [AlbumController::class, 'show']);
Route::get('albums', [AlbumController::class, 'index']);

Route::get('genres/{id}', [GenreController::class, 'show']);
Route::get('genres', [GenreController::class, 'index']);

Route::get('artists', [ArtistController::class, 'index']);
Route::get('artists/{id}', [ArtistController::class, 'show']);


// com mmiddlware
Route::middleware('auth:sanctum')->group(function () {

    // Usuário
    Route::post('logout', [UserController::class, 'logout']);
    Route::get('me', [UserController::class, 'me']);
    Route::get('users', [UserController::class, 'index']);
    Route::get('users/{id}', [UserController::class, 'show']);
    Route::put('users/{id}', [UserController::class, 'update']);
    Route::delete('users/{id}', [UserController::class, 'destroy']);

    // Música
    Route::post('songs', [SongController::class, 'store']);
    Route::put('songs/{song}', [SongController::class, 'update']);
    Route::patch('songs/{song}', [SongController::class, 'update']);
    Route::delete('songs/{song}', [SongController::class, 'destroy']);

    // album
    Route::post('albums', [AlbumController::class, 'store']);
    Route::put('albums/{id}', [AlbumController::class, 'update']);
    Route::delete('albums/{id}', [AlbumController::class, 'destroy']);
    Route::patch('albums/{id}/inactivate', [AlbumController::class, 'inactivate']);
    Route::patch('albums/{id}/activate', [AlbumController::class, 'activate']);

    // genero
    Route::post('genres', [GenreController::class, 'store']);
    Route::put('genres/{id}', [GenreController::class, 'update']);
    Route::delete('genres/{id}', [GenreController::class, 'destroy']);

    // artistas
    Route::post('artists', [ArtistController::class, 'store']);
    Route::put('artists/{id}', [ArtistController::class, 'update']);
    Route::delete('artists/{id}', [ArtistController::class, 'destroy']);
    

    // playlist
    Route::get('playlists/user', [PlaylistController::class, 'listPlaylistsUser']);
    Route::get('playlists', [PlaylistController::class, 'index']);
    Route::get('playlists/{id}', [PlaylistController::class, 'show']);
    Route::post('playlists', [PlaylistController::class, 'store']);
    Route::put('playlists/{id}', [PlaylistController::class, 'update']);
    Route::delete('playlists/{id}', [PlaylistController::class, 'destroy']);

    Route::post('playlists/{id}/songs', [PlaylistController::class, 'addSong']);
    Route::delete('playlists/{id}/songs/{songId}', [PlaylistController::class, 'removeSong']);

    Route::patch('playlists/{id}/inactivate', [PlaylistController::class, 'inactivate']);
    Route::patch('playlists/{id}/activate', [PlaylistController::class, 'activate']);
});