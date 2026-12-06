<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PublicacionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id_publicacion' => $this->id_publicacion,
            'id_usuario' => $this->id_usuario,
            'autor' => $this->whenLoaded('usuario', fn () => $this->usuario->nombre),
            'texto' => $this->texto,
            'fecha' => $this->fecha_publicacion?->format('d/m/Y H:i'),
            'comentarios_count' => $this->whenCounted('comentarios'),
            'comentarios' => ComentarioResource::collection($this->whenLoaded('comentarios')),
        ];
    }
}