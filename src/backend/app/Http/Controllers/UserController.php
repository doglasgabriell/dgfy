<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use App\Mail\WelcomeMail;
use Illuminate\Support\Facades\Mail;

class UserController extends Controller
{
    // CADASTRO DE UM NOVO USUÁRIO
    public function store(StoreUserRequest $request)
    {
        $user = User::create($request->validated());

        Mail::to($user->email)->send(new WelcomeMail($user));

        return response()->json([
            "message" => "created",
            "data"    => $user
        ], 201);
    }

    // LOGIN: valida credenciais e emite o Bearer token
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email'    => 'required|email|max:255',
            'password' => 'required|string|min:6'
        ]);

        $user = User::where('email', $request->input('email'))->first();

        if (!$user || !Hash::check($request->input('password'), $user->password)) {
            return response()->json([
                'message' => 'Email or Password incorrect'
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login Successful',
            'data' => [
                'id'         => $user->id,
                'name'       => $user->name,
                'email'      => $user->email,
                'token'      => $token,
                'token_type' => 'Bearer',
            ]
        ], 200);
    }

    // LOGOUT: revoga o token usado na requisição
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out'], 200);
    }

    // DADOS DO USUÁRIO AUTENTICADO
    public function me(Request $request): JsonResponse
    {
        return response()->json(['data' => $request->user()], 200);
    }

    // ENCONTRAR TODOS OS USUÁRIOS
    public function index(): JsonResponse
    {
        return response()->json([
            'message' => 'Registered Users',
            'data'    => User::all()
        ], 200);
    }

    // ENCONTRAR UM USUÁRIO SÓ
    public function show(int $id): JsonResponse
    {
        return response()->json([
            'message' => 'User found',
            'data'    => User::findOrFail($id)
        ], 200);
    }

    // ATUALIZAR O PRÓPRIO USUÁRIO
    public function update(Request $request, int $id): JsonResponse
    {
        if ($request->user()->id !== $id) {
            return response()->json(['message' => 'Access denied'], 403);
        }

        $validated = $request->validate([
            'email'    => ['sometimes', 'email', Rule::unique('users', 'email')->ignore($id)],
            'password' => ['sometimes', 'string', 'min:6', 'confirmed'],
            'name'     => ['sometimes', 'string', 'min:3', 'max:50'],
        ]);

        if (!count($validated)) {
            return response()->json(['message' => 'Fill the fields to update.'], 400);
        }

        $user = $request->user();
        $user->update($validated);

        return response()->json([
            'message' => 'Data updated successfully',
            'data' => [
                'name'    => $user->name,
                'email'   => $user->email,
                'pic_url' => $user->pic_url,
            ]
        ], 200);
    }

    // EXCLUIR O PRÓPRIO USUÁRIO
    public function destroy(Request $request, int $id): JsonResponse
    {
        if ($request->user()->id !== $id) {
            return response()->json(['message' => 'Access denied'], 403);
        }

        $user = $request->user();
        $user->tokens()->delete(); // revoga todos os tokens
        $user->delete();

        return response()->json(['message' => 'User deleted'], 200);
    }
}
