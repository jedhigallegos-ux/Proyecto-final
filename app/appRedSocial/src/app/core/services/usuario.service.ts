import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_BASE_URL } from '../api/api-config';
import { ApiResponse } from '../api/api.models';
import { LoginPayload, RegistroPayload, Usuario } from '../models/usuario';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  registro(payload: RegistroPayload): Observable<Usuario> {
    return this.http.post<ApiResponse<Usuario>>(`${this.baseUrl}/registro`, payload).pipe(map((r) => r.data));
  }

  login(payload: LoginPayload): Observable<Usuario> {
    return this.http.post<ApiResponse<Usuario>>(`${this.baseUrl}/login`, payload).pipe(map((r) => r.data));
  }
}