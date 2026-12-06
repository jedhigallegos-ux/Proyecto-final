<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PerfilSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('perfiles')->insert([
            ['id_usuario' => 1, 'fecha_nacimiento' => '1950-11-13'],
            ['id_usuario' => 2, 'fecha_nacimiento' => '1992-08-25'],
            ['id_usuario' => 3, 'fecha_nacimiento' => '1999-02-20'],
        ]);
    }
}