<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ComentarioSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('comentarios')->insert([
            [
                'id_usuario' => 2,
                'id_publicacion' => 1,
                'texto' => 'La M4A1',
                'fecha_comentario' => '2026-11-14 19:00:00',
            ],
            [
                'id_usuario' => 3,
                'id_publicacion' => 1,
                'texto' => 'La M4A1',
                'fecha_comentario' => '2026-11-14 19:30:00',
            ],
            [
                'id_usuario' => 1,
                'id_publicacion' => 2,
                'texto' => 'Estoy justo detras de ti',
                'fecha_comentario' => '2026-11-15 09:40:00',
            ],
        ]);
    }
}