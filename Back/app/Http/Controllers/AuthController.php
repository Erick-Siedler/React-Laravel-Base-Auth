<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    function auth(Request $request){
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|min:8'
        ]);

        if(!Auth::attempt([
            'email' => $credentials['email'],
            'password' => $credentials['password']
        ])) {
            return response()->json([
                'success' => false,
                'message' => 'Erro ao realizar login'
            ]);
        }

        $request->session()->regenerate();

        return response()->json([
            'success' => true,
            'message' => 'Login realizado com sucesso'
        ]);

    }

    function logout(Request $request){
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Logout realizado com sucesso'
        ]);
    }

    function me(Request $request){

        return response()->json([
            'success' => true,
            'user' => $request->user()
        ]);
    }
}
