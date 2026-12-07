<?php

namespace App\Http\Controllers;

use App\Actions\FileStorage;
use App\Http\Requests\StoreSongRequest;
use App\Http\Requests\UpdateSongRequest;
use App\Models\Song;
use Illuminate\Http\Request;

class SongController extends Controller
{
    private FileStorage $fileHandler;

    public function __construct()
    {
        $this->fileHandler = new FileStorage("public", "songs");
    }

    // READ
    public function index(Request $request)
    {

    // paginacao vi com o alef
        $limit = $request->query("limit");
        $page  = $request->query("page");
        $term  = $request->query("term");

        $songs = Song::with(["album.artist", "genre"]);

        if ($term) {
            $songs->where("title", "like", "%" . $term . "%");
        }

        $songs = $limit
            ? $songs->paginate(perPage: $limit, page: $page)
            : $songs->get();

        return response()->json($songs, 200);
    }

    // READ
    public function show(Song $song)
    {
        return response()->json($song->load(['album.artist', 'genre']));
    }

    // CREATE
    public function store(StoreSongRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('audio')) {
            $data['audio_path'] = $this->fileHandler->save($request->file('audio'));
        }

        unset($data['audio']);

        $song = Song::create($data);

        return response()->json($song->load(['album', 'genre']), 201);
    }

    // UPDATE
    public function update(UpdateSongRequest $request, Song $song)
    {
        $data = $request->validated();

        if ($request->hasFile('audio')) {
            $this->fileHandler->delete($song->audio_path);
            $data['audio_path'] = $this->fileHandler->save($request->file('audio'));
        }

        unset($data['audio']);

        $song->update($data);

        return response()->json($song->load(['album', 'genre']));
    }

    // DELETE
    public function destroy(Song $song)
    {
        $this->fileHandler->delete($song->audio_path);

        $song->delete();

        return response()->noContent();
    }
}
