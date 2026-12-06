import { ApiError } from '../api/api-error';

export function mensajeDe(e: ApiError): string {
  if (e.fieldErrors) {
    const mensajes = Object.values(e.fieldErrors).flat();
    if (mensajes.length > 0) {
      return mensajes.join(' ');
    }
  }
  return e.message;
}