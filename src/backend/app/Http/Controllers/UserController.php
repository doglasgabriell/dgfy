<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    // CADASTRO DE UM NOVO USUÁRIO
    public function store(Request $request)
    {
        $ValidateData = $request->validate([
            'name' => 'required|string|max:50|min:3',
            'email' => 'required|email|max:255',
            'password' => 'required|string|min:6'
        ]);

        $user = User::create($ValidateData);

        return response()->json([
            "message" => "created",
            "data" => $user
        ], 201);
    }

    // LOGIN DE USUÁRIO
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email|max:255',
            'password' => 'required|string|min:6'
        ]);

        $emailFromRequest = $request->input('email');
        $passwordFromRequest = $request->input('password');

        $registredUser = User::where('email', $emailFromRequest)->first();

        if(empty($registredUser)) {
            return response()->json([
                'message' => "Email or Passwor incorrect"
            ], 400);
        }

        if(!hash::check($passwordFromRequest, $registredUser->password)) {
            return response()->json([
                'message' => "Email or Password incorrect",
            ], 400);
        }

        return response()->json([   
            'message' => 'Login Successfull',
            'data' => [
                'id' => $registredUser->id,
                'name' => $registredUser->name,
                'email' => $registredUser->email 
            ]
        ], 200);
    }

    // ENCONTRAR TODOS OS USUARIOS
    public function index() {
        $registredUsers = User::all();

        return response()->json([
            'message' => 'Registred Users',
            'data' => $registredUsers
        ], 200);
    }

    // ENCONTRAR UM USUARIO SÓ
    public function show(int $id) {
        $registredUser = User::findOrFail($id);

        return response()->json([
            "message" => 'User found',
            'data' => $registredUser
        ]);
    }

    // ATUALIZAR UM CAMPO ESPECIFICO DO USUARIO
    public function update(Request $request, int $id) {
        $validatedUser = $request->validate([
            'email' => 'nullable|email|unique:users,email',
            'password' => 'nullable|password|min:6|confirmed',
            'name' => 'nullable|min:3|max:50'
        ]);

        
        $userFound = User::where('id', $id)->first();
        
        $userLoggedRequest = $request->user()->id;
    
        if ($userLoggedRequest !== $userFound) {
            return response()->json([
                "message" => "Acess denied"
            ], 403);
        }

        $userFound->update($validatedUser);

        return response()->json([
            'message' => 'data updated sucessfull',
            'data' => [
                'name' => $userFound->name,
                'email' => $userFound->email,
                'pic_url' => $userFound->pic_url
            ]
        ]);
    }

    public function destroy(Request $request, int $id) {
        $userFoundForDeletion = User::findOrFail($id);

        $userLoggedRequest = $request->user->id();

        if($userLoggedRequest !== $userFoundForDeletion) {
            return response()->json([
                'message' => 'Acess denied'
            ], 403);
        }

        $userFoundForDeletion->delete();

        return response()->json([
            "message" => "user deleted",
            "data" => $userFoundForDeletion
        ]);

    }
}
