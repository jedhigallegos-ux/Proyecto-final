export interface Comentario {
  id_comentario: number;
  id_usuario: number;
  autor: string;
  texto: string;
  fecha: string;
}

export interface ComentarioPayload {
  id_usuario: number;
  id_publicacion: number;
  texto: string;
}