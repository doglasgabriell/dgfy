<?php

namespace App\Http\Controllers;

use App\Models\Genre;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class GenreController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $limit = $request->query("limit");
        $page  = $request->query("page");
        $term  = $request->query("term");

        $genres = Genre::withCount("songs");

        if ($term) {
            $genres->where("name", "like", "%" . $term . "%");
        }

        $genres = $limit
            ? $genres->paginate(perPage: $limit, page: $page)
            : $genres->get();

        return response()->json($genres, 200);
    }


    public function show(int $id): JsonResponse
    {
        $genre = Genre::with("songs.album")
            ->withCount("songs")
            ->findOrFail($id);

        return response()->json($genre, 200);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "name"        => ["required", "string", "max:255", "unique:genres,name"],
            "description" => ["nullable", "string"],
        ]);

        $genre = Genre::create($validated);

        return response()->json($genre, 201);
    }


    public function update(Request $request, int $id): JsonResponse
    {
        $genre = Genre::findOrFail($id);

        $validated = $request->validate([
            "name"        => [
                "sometimes",
                "required",
                "string",
                "max:255",
                Rule::unique("genres", "name")->ignore($genre->id),
            ],
            "description" => ["sometimes", "nullable", "string"],
        ]);

        if (!count($validated)) {
            return response()->json([
                "message" => "Fill the fields to update."
            ], 400);
        }

        $genre->update($validated);

        return response()->json($genre, 200);
    }


    public function destroy(int $id): JsonResponse
    {
        $genre = Genre::findOrFail($id);

        if ($genre->songs()->exists()) {
            return response()->json([
                "message" => "Cannot delete a genre that has songs."
            ], 409);
        }

        $genre->delete();

        return response()->json([
            "message" => "Genre removed successfully!"
        ], 200);
    }
}
