<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreArtistRequest;
use App\Models\Artist;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ArtistController extends Controller
{
    // READ (lista)
    public function index(Request $request): JsonResponse
    {
        $limit   = $request->query("limit");
        $page    = $request->query("page");
        $term    = $request->query("term");
        $genreId = $request->query("genre_id");

        $artists = Artist::with("genre")->withCount("albums");

        if ($term) {
            $artists->where("name", "like", "%" . $term . "%");
        }

        if ($genreId) {
            $artists->where("genre_id", $genreId);
        }

        $artists = $limit
            ? $artists->paginate(perPage: $limit, page: $page)
            : $artists->get();

        return response()->json($artists, 200);
    }

    public function show(int $id): JsonResponse
    {
        $artist = Artist::with(["genre", "albums.songs"])
            ->withCount("albums")
            ->findOrFail($id);

        return response()->json($artist, 200);
    }

    // CREATE
    public function store(StoreArtistRequest $request): JsonResponse
    {
        $artist = Artist::create($request->validated());

        return response()->json($artist->load("genre"), 201);
    }

    // UPDATE
    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            "name"              => ["sometimes", "required", "string", "max:255"],
            "genre_id"          => ["sometimes", "required", "integer", "exists:genres,id"],
            "monthly_listeners" => ["sometimes", "integer", "min:0"],
        ]);

        if (!count($validated)) {
            return response()->json([
                "message" => "Fill the fields to update."
            ], 400);
        }

        $artist = Artist::findOrFail($id);
        $artist->update($validated);

        return response()->json($artist->load("genre"), 200);
    }

    // DELETE
    public function destroy(int $id): JsonResponse
    {
        $artist = Artist::findOrFail($id);

        if ($artist->albums()->withTrashed()->exists()) {
            return response()->json([
                "message" => "Cannot delete an artist that has albums."
            ], 409);
        }

        $artist->delete();

        return response()->json([
            "message" => "Artist removed successfully!"
        ], 200);
    }
}
