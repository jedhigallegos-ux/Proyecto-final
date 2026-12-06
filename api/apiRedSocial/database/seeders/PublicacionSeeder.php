<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
class PublicacionSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('publicaciones')->insert([
    [
        'id_usuario' => 1,
        'texto' => '¿Es mejor una M4A1 o una AK-47?',
        'fecha_publicacion' => '2026-11-14 18:45:00',
    ], 

    [
        'id_usuario' => 2,
        'texto' => 'Oigan, ¿Donde esta todo el mundo? ¿hola? ¿hay algien ahi?',
        'fecha_publicacion' => '2026-11-15 09:10:00',
    ],

    [
        'id_usuario' => 3,
        'texto' => '¿Eso me convierte en la unica mujer viva en la tierra?',
        'fecha_publicacion' => '2026-11-15 11:15:00',
    ],
]);
    }
}