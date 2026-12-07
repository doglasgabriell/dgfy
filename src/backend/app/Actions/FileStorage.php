<?php

namespace App\Actions;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class FileStorage
{
    public function __construct(
        private string $disk,
        private string $folder
    ) {}

    public function save(UploadedFile $file): string
    {
        return $file->store($this->folder, $this->disk);
    }

    public function delete(?string $path): void
    {
        if ($path) {
            Storage::disk($this->disk)->delete($path);
        }
    }
}
