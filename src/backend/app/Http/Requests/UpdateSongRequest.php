<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateSongRequest extends FormRequest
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
            'title'            => 'sometimes|required|string|max:255',
            'duration_seconds' => 'sometimes|required|integer|min:1',
            'is_explicit'      => 'sometimes|boolean',
            'track_number'     => 'sometimes|integer|min:1',
            'description'      => 'sometimes|required|string',
            'album_id'         => 'sometimes|required|exists:albums,id',
            'genre_id'         => 'sometimes|required|exists:genres,id',
            'audio'            => 'sometimes|file|mimes:mp3|max:20480'
        ];
    }
}
