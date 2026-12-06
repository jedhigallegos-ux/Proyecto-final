import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { ApiError } from '../core/api/api-error';
import { mensajeDe } from '../core/forms/mensaje-error';
import { textoRequerido } from '../core/forms/validators';
import { Publicacion } from '../core/models/publicacion';
import { PublicacionService } from '../core/services/publicacion.service';
import { SesionService } from '../core/services/sesion.service';

type Filtro = 'todas' | 'mias';

@Component({
  selector: 'app-feed',
  templateUrl: 'feed.page.html',
  imports: [ReactiveFormsModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent],
})
export class FeedPage {
  private readonly fb = inject(FormBuilder);
  private readonly publicaciones = inject(PublicacionService);
  private readonly router = inject(Router);
  readonly sesion = inject(SesionService);

  readonly items = signal<Publicacion[]>([]);
  readonly filtro = signal<Filtro>('todas');
  readonly hayMas = signal(false);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly publicando = signal(false);
  readonly errorPublicar = signal<string | null>(null);
  private pagina = 1;

  readonly form = this.fb.nonNullable.group({
    texto: ['', [Validators.required, textoRequerido, Validators.maxLength(500)]],
  });

  ionViewWillEnter() {
    this.cargar(true);
  }

  cargar(reiniciar: boolean) {
    const pagina = reiniciar ? 1 : this.pagina + 1;
    const idUsuario = this.filtro() === 'mias' ? this.sesion.usuario()?.id_usuario : undefined;

    this.cargando.set(true);
    this.error.set(null);
    this.publicaciones.listar(pagina, idUsuario).subscribe({
      next: (page) => {
        this.pagina = page.pagination.current_page;
        this.items.update((actuales) => (reiniciar ? page.items : [...actuales, ...page.items]));
        this.hayMas.set(page.pagination.current_page < page.pagination.last_page);
        this.cargando.set(false);
      },
      error: (e: ApiError) => {
        this.error.set(e.message);
        this.cargando.set(false);
      },
    });
  }

  cambiarFiltro(filtro: Filtro) {
    if (filtro === this.filtro()) {
      return;
    }
    this.filtro.set(filtro);
    this.cargar(true);
  }

  publicar() {
    const usuario = this.sesion.usuario();
    if (!usuario) {
      return;
    }
    if (this.form.invalid) {
      this.errorPublicar.set('Escribe algo para publicar (máximo 500 caracteres).');
      return;
    }

    this.publicando.set(true);
    this.errorPublicar.set(null);
    this.publicaciones
      .crear({ id_usuario: usuario.id_usuario, texto: this.form.controls.texto.value.trim() })
      .subscribe({
        next: () => {
          this.form.reset();
          this.publicando.set(false);
          this.cargar(true);
        },
        error: (e: ApiError) => {
          this.publicando.set(false);
          this.errorPublicar.set(mensajeDe(e));
        },
      });
  }

  salir() {
    this.sesion.cerrar();
    this.items.set([]);
    this.filtro.set('todas');
    this.router.navigateByUrl('/entrar', { replaceUrl: true });
  }
}