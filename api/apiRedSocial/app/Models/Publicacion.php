<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Publicacion extends Model
{
    protected $table = 'publicaciones';
    protected $primaryKey = 'id_publicacion';
    public $timestamps = false;

    protected $fillable = ['id_usuario', 'texto'];

    protected function casts(): array
    {
        return ['fecha_publicacion' => 'datetime'];
    }

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'id_usuario', 'id_usuario');
    }

    public function comentarios()
    {
        return $this->hasMany(Comentario::class, 'id_publicacion', 'id_publicacion')
            ->orderBy('fecha_comentario')
            ->orderBy('id_comentario');
    }
}