<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegistroRequest;
use App\Http\Resources\UsuarioResource;
use App\Http\Responses\ApiResponse;
use App\Models\Usuario;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class UsuarioController extends Controller
{
    public function registro(RegistroRequest $request)
    {
        try {
            $datos = $request->validated();

            $usuario = DB::transaction(function () use ($datos) {
                $usuario = Usuario::create([
                    'nombre' => $datos['nombre'],
                    'contrasena' => $datos['contrasena'],
                ]);
                $usuario->perfil()->create([
                    'fecha_nacimiento' => $datos['fecha_nacimiento'] ?? null,
                ]);

                return $usuario;
            });

            return ApiResponse::success('Cuenta creada correctamente', 201, new UsuarioResource($usuario->load('perfil')));
        } catch (Exception $e) {
            Log::error('Error al crear cuenta', ['exception' => $e]);
            return ApiResponse::error('No se pudo crear la cuenta', 500);
        }
    }

    public function login(LoginRequest $request)
    {
        try {
            $datos = $request->validated();
            $usuario = Usuario::where('nombre', $datos['nombre'])->first();

            if (! $usuario || ! Hash::check($datos['contrasena'], $usuario->contrasena)) {
                return ApiResponse::error('Nombre o contraseña incorrectos', 401);
            }

            return ApiResponse::success('Sesión iniciada', 200, new UsuarioResource($usuario->load('perfil')));
        } catch (Exception $e) {
            Log::error('Error al iniciar sesión', ['exception' => $e]);
            return ApiResponse::error('No se pudo iniciar sesión', 500);
        }
    }
}