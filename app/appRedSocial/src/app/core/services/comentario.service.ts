import { Injectable } from '@angular/core';
import { WritableApiService } from '../api/writable-api.service';
import { Comentario, ComentarioPayload } from '../models/comentario';

@Injectable({ providedIn: 'root' })
export class ComentarioService extends WritableApiService<Comentario, ComentarioPayload> {
  protected readonly resource = 'comentario';
}