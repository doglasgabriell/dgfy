<?php

use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');


// ROTA DE USUÁRIOS
Route::prefix('/user')->group(function () {
    // http://127.0.0.1:8000/api/user/create
    Route::post('/create', [UserController::class, 'store']);

    // http://127.0.0.1:8000/api/user/login
    Route::post('/login', [UserController::class, 'login']);

    //  http://127.0.0.1:8000/api/user/registred-users
    Route::get('/show-registred-users', [UserController::class, 'index']);

    //  http://127.0.0.1:8000/api/user/registred-users
    Route::get('/show-registred-user/{id}', [UserController::class, 'show']);

    //  http://127.0.0.1:8000/api/user/updated-user/{id}
    Route::put('/updated-user/{id}', [UserController::class, 'update']);

    //  http://127.0.0.1:8000/api/user/delete-user/{id}
    Route::delete('/delete-user/{id}', [UserController::class, 'destroy']);
});
