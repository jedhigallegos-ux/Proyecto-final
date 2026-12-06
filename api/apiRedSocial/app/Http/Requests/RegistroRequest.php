<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegistroRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombre' => 'required|string|min:3|max:80|unique:usuarios,nombre',
            'contrasena' => 'required|string|min:3|max:120',
            'fecha_nacimiento' => 'nullable|date_format:Y-m-d',
        ];
    }
}