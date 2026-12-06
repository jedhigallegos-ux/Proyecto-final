<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('comentarios', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->increments('id_comentario');
            $table->unsignedInteger('id_usuario');
            $table->unsignedInteger('id_publicacion');
            $table->text('texto');
            $table->dateTime('fecha_comentario')->useCurrent();

            $table->unique(['id_usuario', 'id_publicacion', 'fecha_comentario'], 'uq_comentario');
            $table->index('id_publicacion', 'idx_com_publicacion');
            $table->index('id_usuario', 'idx_com_usuario');

            $table->foreign('id_usuario')
                ->references('id_usuario')
                ->on('usuarios')
                ->onUpdate('cascade')
                ->onDelete('cascade');
            $table->foreign('id_publicacion')
                ->references('id_publicacion')
                ->on('publicaciones')
                ->onUpdate('cascade')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('comentarios');
    }
};