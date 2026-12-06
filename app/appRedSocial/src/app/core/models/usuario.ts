export interface Usuario {
  id_usuario: number;
  nombre: string;
  perfil?: { fecha_nacimiento: string | null } | null;
}

export interface LoginPayload {
  nombre: string;
  contrasena: string;
}

export interface RegistroPayload extends LoginPayload {
  fecha_nacimiento?: string | null;
}