import { Routes } from '@angular/router';
import { sesionGuard } from './core/sesion.guard';

export const routes: Routes = [
  {
    path: 'entrar',
    loadComponent: () => import('./entrar/entrar.page').then((m) => m.EntrarPage),
  },
  {
    path: 'feed',
    canActivate: [sesionGuard],
    loadComponent: () => import('./feed/feed.page').then((m) => m.FeedPage),
  },
  {
    path: 'publicacion/:id',
    canActivate: [sesionGuard],
    loadComponent: () => import('./publicacion/publicacion.page').then((m) => m.PublicacionPage),
  },
  { path: '', redirectTo: 'feed', pathMatch: 'full' },
  { path: '**', redirectTo: 'feed' },
];
