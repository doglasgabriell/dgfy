<?php

use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// ROTA DE USUÁRIOS
Route::prefix('/user')->group(function () {
    // http://127.0.0.1:8000/api/user/create
    Route::post('/create', [UserController::class, 'store']);
});
