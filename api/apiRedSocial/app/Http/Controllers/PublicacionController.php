<?php

namespace App\Http\Controllers;

use App\Http\Requests\PublicacionRequest;
use App\Http\Resources\PublicacionCollection;
use App\Http\Resources\PublicacionResource;
use App\Http\Responses\ApiResponse;
use App\Models\Publicacion;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PublicacionController extends Controller
{
    public function index(Request $request)
    {
        try {
            $consulta = Publicacion::with('usuario')
                ->withCount('comentarios')
                ->orderBy('fecha_publicacion', 'desc')
                ->orderBy('id_publicacion', 'desc');

            if ($request->filled('usuario')) {
                $consulta->where('id_usuario', (int) $request->query('usuario'));
            }

            $publicaciones = new PublicacionCollection($consulta->paginate(15));
            return ApiResponse::success('Listado de publicaciones', 200, $publicaciones);
        } catch (Exception $e) {
            Log::error('Error al listar publicaciones', ['exception' => $e]);
            return ApiResponse::error('No se pudo obtener el listado de publicaciones', 500);
        }
    }

    public function store(PublicacionRequest $request)
    {
        try {
            $publicacion = Publicacion::create($request->validated())->refresh();
            $publicacion->load('usuario')->loadCount('comentarios');

            return ApiResponse::success('Publicación creada correctamente', 201, new PublicacionResource($publicacion));
        } catch (Exception $e) {
            Log::error('Error al crear publicación', ['exception' => $e]);
            return ApiResponse::error('No se pudo crear la publicación', 500);
        }
    }

    public function show(Publicacion $publicacion)
    {
        try {
            $publicacion->load(['usuario', 'comentarios.usuario'])->loadCount('comentarios');

            return ApiResponse::success('Información de la publicación', 200, new PublicacionResource($publicacion));
        } catch (Exception $e) {
            Log::error('Error al consultar publicación', ['exception' => $e]);
            return ApiResponse::error('No se pudo obtener la publicación', 500);
        }
    }

    public function destroy(Request $request, Publicacion $publicacion)
    {
        try {
            if ((int) $request->query('id_usuario') !== (int) $publicacion->id_usuario) {
                return ApiResponse::error('Solo puedes eliminar tus propias publicaciones', 403);
            }

            $publicacion->delete();
            return ApiResponse::success('Publicación eliminada correctamente', 200);
        } catch (Exception $e) {
            Log::error('Error al eliminar publicación', ['exception' => $e]);
            return ApiResponse::error('No se pudo eliminar la publicación', 500);
        }
    }
}