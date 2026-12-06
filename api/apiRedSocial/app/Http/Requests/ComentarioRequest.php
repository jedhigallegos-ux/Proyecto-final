<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ComentarioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'id_usuario' => 'required|integer|exists:usuarios,id_usuario',
            'id_publicacion' => 'required|integer|exists:publicaciones,id_publicacion',
            'texto' => 'required|string|max:500',
        ];
    }
}