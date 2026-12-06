import { Component, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { ApiError } from '../core/api/api-error';
import { mensajeDe } from '../core/forms/mensaje-error';
import { textoRequerido } from '../core/forms/validators';
import { Publicacion } from '../core/models/publicacion';
import { ComentarioService } from '../core/services/comentario.service';
import { PublicacionService } from '../core/services/publicacion.service';
import { SesionService } from '../core/services/sesion.service';

@Component({
  selector: 'app-publicacion',
  templateUrl: 'publicacion.page.html',
  imports: [ReactiveFormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent],
})
export class PublicacionPage {
  private readonly fb = inject(FormBuilder);
  private readonly publicaciones = inject(PublicacionService);
  private readonly comentarios = inject(ComentarioService);
  private readonly router = inject(Router);
  readonly sesion = inject(SesionService);

  readonly id = input.required<string>();

  readonly publicacion = signal<Publicacion | null>(null);
  readonly error = signal<string | null>(null);
  readonly enviando = signal(false);
  readonly errorComentario = signal<string | null>(null);

  readonly esMia = computed(() => {
    const publicacion = this.publicacion();
    const usuario = this.sesion.usuario();
    return !!publicacion && !!usuario && publicacion.id_usuario === usuario.id_usuario;
  });

  readonly form = this.fb.nonNullable.group({
    texto: ['', [Validators.required, textoRequerido, Validators.maxLength(500)]],
  });

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    const numero = Number(this.id());
    if (!Number.isInteger(numero) || numero < 1) {
      this.error.set('La publicación no existe.');
      return;
    }
    this.publicaciones.get(numero).subscribe({
      next: (publicacion) => {
        this.publicacion.set(publicacion);
        this.error.set(null);
      },
      error: (e: ApiError) => {
        this.error.set(e.status === 404 ? 'La publicación no existe o ya fue eliminada.' : e.message);
      },
    });
  }

  comentar() {
    const usuario = this.sesion.usuario();
    const publicacion = this.publicacion();
    if (!usuario || !publicacion) {
      return;
    }
    if (this.form.invalid) {
      this.errorComentario.set('Escribe un comentario (máximo 500 caracteres).');
      return;
    }

    this.enviando.set(true);
    this.errorComentario.set(null);
    this.comentarios
      .create({
        id_usuario: usuario.id_usuario,
        id_publicacion: publicacion.id_publicacion,
        texto: this.form.controls.texto.value.trim(),
      })
      .subscribe({
        next: () => {
          this.form.reset();
          this.enviando.set(false);
          this.cargar();
        },
        error: (e: ApiError) => {
          this.enviando.set(false);
          this.errorComentario.set(mensajeDe(e));
        },
      });
  }

  eliminar() {
    const publicacion = this.publicacion();
    const usuario = this.sesion.usuario();
    if (!publicacion || !usuario || !confirm('¿Eliminar esta publicación? No se puede deshacer.')) {
      return;
    }
    this.publicaciones.eliminar(publicacion.id_publicacion, usuario.id_usuario).subscribe({
      next: () => {
        this.router.navigateByUrl('/feed', { replaceUrl: true });
      },
      error: (e: ApiError) => this.error.set(e.message),
    });
  }
}