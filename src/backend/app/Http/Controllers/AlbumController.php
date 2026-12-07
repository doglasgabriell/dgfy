<?php

namespace App\Http\Controllers;

use App\Actions\FileStorage;
use App\Http\Requests\StoreAlbumRequest;
use App\Http\Requests\UpdateAlbumRequest;
use App\Models\Album;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AlbumController extends Controller
{
    private FileStorage $fileHandler;

    public function __construct()
    {
        $this->fileHandler = new FileStorage("public", "albums");
    }
    
    // CREATE
    public function store(StoreAlbumRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $validated['cover_image'] = $this->fileHandler->save($request->file('cover_image'));

        $album = Album::create($validated);

        return response()->json($album->load(['artist', 'songs']), 201);
    }

    // UPDATE
    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'title'        => ['sometimes', 'required', 'string', 'max:255'],
            'release_year' => ['sometimes', 'required', 'integer', 'min:1900', 'max:' . (date('Y') + 1)],
            'artist_id'    => ['sometimes', 'required', 'integer', 'exists:artists,id'],
            'cover_image'  => ['sometimes', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        if (!count($validated)) {
            return response()->json([
                'message' => 'Fill the fields to update.'
            ], 400);
        }

        $album = Album::findOrFail($id);

        if ($request->hasFile('cover_image')) {
            $this->fileHandler->delete($album->cover_image);
            $validated['cover_image'] = $this->fileHandler->save($request->file('cover_image'));
        }

        $album->update($validated);

        return response()->json($album->load(['artist', 'songs']), 200);
    }
}
