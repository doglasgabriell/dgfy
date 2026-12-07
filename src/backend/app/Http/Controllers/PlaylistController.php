<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePlaylistRequest;
use App\Models\Playlist;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PlaylistController extends Controller
{

    // alef fortaleceu na ajuda
    public function index(Request $request)
    {
        $limit = $request->query("limit");
        $page  = $request->query("page");
        $term  = $request->query("term");

        $playlists = Playlist::with("songs.album.artist")
            ->withCount("songs")
            ->withSum("songs", "duration_seconds");

        if ($term) {
            $playlists->where("title", "like", "%" . $term . "%");
        }

        $playlists = $limit
            ? $playlists->paginate(perPage: $limit, page: $page)
            : $playlists->get();

        return response()->json($playlists, 200);
    }

    public function listPlaylistsUser(Request $request)
    {
        $playlists = Playlist::with("songs.album.artist")
            ->withCount("songs")
            ->withSum("songs", "duration_seconds")
            ->where("user_id", $request->user()->id)
            ->get();

        return response()->json($playlists, 200);
    }

    public function show(int $id): JsonResponse
    {
        $playlist = Playlist::with("songs.album.artist")
            ->withCount("songs")
            ->withSum("songs", "duration_seconds")
            ->findOrFail($id);

        return response()->json($playlist, 200);
    }

    public function store(StorePlaylistRequest $request)
    {
        $data = $request->validated();
        $songIds = $data["song_ids"] ?? [];
        unset($data["song_ids"]);

        $data["duration_seconds"] = 0;
        $data["songs_quantity"]   = 0;

        $playlist = Playlist::create($data);

        foreach (array_values($songIds) as $i => $songId) {
            $playlist->songs()->attach($songId, ["position" => $i + 1]);
        }

        return response()->json([
            "message"  => "Playlist created successfully!",
            "playlist" => $playlist->load("songs.album.artist")
                ->loadCount("songs")
                ->loadSum("songs", "duration_seconds"),
        ], 201);
    }

    public function addSong(Request $request, int $id)
    {
        $data = $request->validate([
            "song_id" => ["required", "integer", "exists:songs,id"],
        ]);

        $playlist = Playlist::findOrFail($id);

        if ($playlist->songs()->where("songs.id", $data["song_id"])->exists()) {
            return response()->json(["message" => "Song already in playlist."], 409);
        }

        $playlist->songs()->attach($data["song_id"], [
            "position" => $playlist->songs()->count() + 1,
        ]);

        return response()->json(["message" => "Song added successfully!"], 201);
    }

    public function removeSong(int $id, int $songId): JsonResponse
    {
        $playlist = Playlist::findOrFail($id);
        $playlist->songs()->detach($songId);

        return response()->json(["message" => "Song removed successfully!"], 200);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            "type"  => ["sometimes", "required", "string", "max:50"],
            "title" => ["sometimes", "required", "string", "max:255"],
        ]);

        if (!count($validated)) {
            return response()->json([
                "message" => "Fill the fields to update."
            ], 400);
        }

        $playlist = Playlist::findOrFail($id);
        $playlist->update($validated);

        return response()->json([
            "message" => "Playlist updated successfully!"
        ], 200);
    }

    public function destroy(int $id)
    {
        $playlist = Playlist::withTrashed()->findOrFail($id);
        $playlist->forceDelete();

        return response()->json([
            "message" => "Playlist removed successfully!"
        ], 200);
    }

    public function inactivate(int $id)
    {
        $playlist = Playlist::findOrFail($id);
        $playlist->delete();

        return response()->json([
            "message" => "Playlist inactivated successfully!"
        ], 200);
    }

    public function activate(int $id): JsonResponse
    {
        $playlist = Playlist::onlyTrashed()->findOrFail($id);
        $playlist->restore();

        return response()->json([
            "message" => "Playlist activated successfully!"
        ], 200);
    }
}