import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { ApiError } from '../core/api/api-error';
import { mensajeDe } from '../core/forms/mensaje-error';
import { textoRequerido } from '../core/forms/validators';
import { SesionService } from '../core/services/sesion.service';
import { UsuarioService } from '../core/services/usuario.service';

@Component({
  selector: 'app-entrar',
  templateUrl: 'entrar.page.html',
  imports: [ReactiveFormsModule, IonHeader, IonToolbar, IonTitle, IonContent],
})
export class EntrarPage {
  private readonly fb = inject(FormBuilder);
  private readonly usuarios = inject(UsuarioService);
  private readonly sesion = inject(SesionService);
  private readonly router = inject(Router);

  readonly modo = signal<'entrar' | 'registro'>('entrar');
  readonly enviando = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, textoRequerido, Validators.minLength(3), Validators.maxLength(80)]],
    contrasena: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    fecha_nacimiento: [''],
  });

  cambiarModo() {
    this.modo.set(this.modo() === 'entrar' ? 'registro' : 'entrar');
    this.error.set(null);
  }

  enviar() {
    this.error.set(null);
    if (this.form.invalid) {
      this.error.set('El nombre debe tener al menos 3 caracteres y la contraseña al menos 3.');
      return;
    }

    const { nombre, contrasena, fecha_nacimiento } = this.form.getRawValue();
    const peticion =
      this.modo() === 'registro'
        ? this.usuarios.registro({ nombre: nombre.trim(), contrasena, fecha_nacimiento: fecha_nacimiento || null })
        : this.usuarios.login({ nombre: nombre.trim(), contrasena });

    this.enviando.set(true);
    peticion.subscribe({
      next: async (usuario) => {
        this.sesion.iniciar(usuario);
        this.form.reset();
        this.enviando.set(false);
        await this.router.navigateByUrl('/feed', { replaceUrl: true });
      },
      error: (e: ApiError) => {
        this.enviando.set(false);
        this.error.set(mensajeDe(e));
      },
    });
  }
}
