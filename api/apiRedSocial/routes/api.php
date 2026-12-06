<?php

use App\Http\Controllers\ComentarioController;
use App\Http\Controllers\PublicacionController;
use App\Http\Controllers\UsuarioController;
use Illuminate\Support\Facades\Route;

Route::post('registro', [UsuarioController::class, 'registro']);
Route::post('login', [UsuarioController::class, 'login']);

Route::apiResource('publicacion', PublicacionController::class)
    ->only(['index', 'store', 'show', 'destroy']);

Route::post('comentario', [ComentarioController::class, 'store']);