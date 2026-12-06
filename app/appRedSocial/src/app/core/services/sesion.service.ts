import { Injectable, signal } from '@angular/core';
import { Usuario } from '../models/usuario';

const CLAVE = 'red_social_usuario';

@Injectable({ providedIn: 'root' })
export class SesionService {
  readonly usuario = signal<Usuario | null>(this.leer());

  iniciar(usuario: Usuario) {
    this.usuario.set(usuario);
    localStorage.setItem(CLAVE, JSON.stringify(usuario));
  }

  cerrar() {
    this.usuario.set(null);
    localStorage.removeItem(CLAVE);
  }

  private leer(): Usuario | null {
    try {
      const texto = localStorage.getItem(CLAVE);
      return texto ? (JSON.parse(texto) as Usuario) : null;
    } catch {
      return null;
    }
  }
}