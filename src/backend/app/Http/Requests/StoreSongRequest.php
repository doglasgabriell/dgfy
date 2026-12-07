<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreSongRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:50|min:6',
            'duration_seconds' => 'required|int',
            'is_explicit' => 'required|bool',
            'track_number' => 'required|int',
            'description' => 'required|string|max:255',
            'album_id' => 'required|exists:albums,id',
            'genre_id' => 'required|exists:genres,id',
            'audio' => 'nullable|file|mimes:mp3|max:20480'
        ];
    }
}
