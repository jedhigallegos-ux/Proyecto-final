import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiResponse, Page } from '../api/api.models';
import { ReadOnlyApiService } from '../api/read-only-api.service';
import { Publicacion, PublicacionPayload } from '../models/publicacion';

@Injectable({ providedIn: 'root' })
export class PublicacionService extends ReadOnlyApiService<Publicacion> {
  protected readonly resource = 'publicacion';

  listar(pagina = 1, idUsuario?: number): Observable<Page<Publicacion>> {
    let params = new HttpParams().set('page', pagina);
    if (idUsuario !== undefined) {
      params = params.set('usuario', idUsuario);
    }
    return this.http.get<ApiResponse<Page<Publicacion>>>(this.url, { params }).pipe(map((r) => r.data));
  }

  crear(payload: PublicacionPayload): Observable<Publicacion> {
    return this.http.post<ApiResponse<Publicacion>>(this.url, payload).pipe(map((r) => r.data));
  }

  eliminar(id: number, idUsuario: number): Observable<void> {
    const params = new HttpParams().set('id_usuario', idUsuario);
    return this.http.delete<ApiResponse<unknown>>(`${this.url}/${id}`, { params }).pipe(map(() => undefined));
  }
}