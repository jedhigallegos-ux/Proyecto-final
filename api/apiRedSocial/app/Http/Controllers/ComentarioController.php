<?php

namespace App\Http\Controllers;

use App\Http\Requests\ComentarioRequest;
use App\Http\Resources\ComentarioResource;
use App\Http\Responses\ApiResponse;
use App\Models\Comentario;
use Exception;
use Illuminate\Support\Facades\Log;

class ComentarioController extends Controller
{
    public function store(ComentarioRequest $request)
    {
        try {
            $comentario = Comentario::create($request->validated())->refresh();

            return ApiResponse::success('Comentario creado correctamente', 201, new ComentarioResource($comentario->load('usuario')));
        } catch (Exception $e) {
            Log::error('Error al crear comentario', ['exception' => $e]);
            return ApiResponse::error('No se pudo crear el comentario', 500);
        }
    }
}