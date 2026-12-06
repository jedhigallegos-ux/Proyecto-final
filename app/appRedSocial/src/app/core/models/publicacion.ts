import type { Comentario } from './comentario';

export interface Publicacion {
  id_publicacion: number;
  id_usuario: number;
  autor: string;
  texto: string;
  fecha: string;
  comentarios_count: number;
  comentarios?: Comentario[];
}

export interface PublicacionPayload {
  id_usuario: number;
  texto: string;
}