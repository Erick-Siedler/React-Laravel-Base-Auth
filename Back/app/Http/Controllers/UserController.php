<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserController extends Controller
{
    function store(Request $request){
        $credentials = $request->validate([
            'name' => 'required|min:3',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|confirmed|min:8'
        ]);

        $user = User::create([
            'name' => $credentials['name'],
            'email' => $credentials['email'],
            'password' => Hash::make($credentials['password'])
        ]);

        if($user){
            return response()->json([
                'success' => true,
                'message' => 'Cadastro concluido com sucesso'
            ]);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Erro ao realizar cadastro'
            ]);
        }
    }
}
