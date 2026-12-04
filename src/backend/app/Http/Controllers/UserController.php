<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    // CADASTRO DE UM NOVO USUÁRIO
    public function store(Request $request) {
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:255',
            'password' => 'required|string|min:6'
        ]);

        $user = User::create($data);

        return response()->json([
            "message" => "created",
            "data" => $user
        ], 201);
    }

    // LOGIN DE USUÁRIO
    public function login(Request $request) {
        
    }
}
