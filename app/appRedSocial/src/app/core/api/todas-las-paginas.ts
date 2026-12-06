import { EMPTY, Observable, expand, reduce } from 'rxjs';
import { Page } from './api.models';

/**
 * Junta los items de todas las paginas de un listado (por ejemplo, para llenar un selector).
 * listar es el metodo list(page) de un servicio.
 */
export function todasLasPaginas<T>(listar: (pagina: number) => Observable<Page<T>>): Observable<T[]> {
  return listar(1).pipe(
    expand((page) =>
      page.pagination.current_page < page.pagination.last_page
        ? listar(page.pagination.current_page + 1)
        : EMPTY,
    ),
    // Aquí le decimos a TypeScript que acumularemos un arreglo de T y que empezará vacío.
    reduce((acumulado: T[], page: Page<T>) => acumulado.concat(page.items), [] as T[])
  );
}