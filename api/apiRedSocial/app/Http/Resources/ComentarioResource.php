<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ComentarioResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id_comentario' => $this->id_comentario,
            'id_usuario' => $this->id_usuario,
            'autor' => $this->whenLoaded('usuario', fn () => $this->usuario->nombre),
            'texto' => $this->texto,
            'fecha' => $this->fecha_comentario?->format('d/m/Y H:i'),
        ];
    }
}