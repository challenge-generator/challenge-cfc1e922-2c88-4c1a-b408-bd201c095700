// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

/**
 * Cliente de base de datos para operaciones de persistencia.
 * Simula un almacenamiento persistente con operaciones CRUD básicas.
 */
export class DatabaseClient {
  private storage: Map<string, Record<string, unknown>> = new Map();

  /**
   * Inserta un nuevo registro en la base de datos.
   * @param collection Nombre de la colección/tabla
   * @param data Datos a insertar
   * @returns Observable con los datos insertados
   */
  insert(collection: string, data: Record<string, unknown>): Observable<Record<string, unknown>> {
    throw new Error('TODO(reto): insert');
  }

  /**
   * Actualiza un registro existente en la base de datos.
   * @param collection Nombre de la colección/tabla
   * @param id Identificador del registro
   * @param data Datos a actualizar
   * @returns Observable con los datos actualizados
   */
  update(collection: string, id: string, data: Record<string, unknown>): Observable<Record<string, unknown>> {
    const key = `${collection}:${id}`;
    
    if (!this.storage.has(key)) {
      return throwError(() => new Error(`Record not found in collection ${collection}`));
    }
    
    const updated = { ...this.storage.get(key), ...data };
    this.storage.set(key, updated);
    return of(updated).pipe(delay(50));
  }

  /**
   * Elimina un registro de la base de datos.
   * @param collection Nombre de la colección/tabla
   * @param id Identificador del registro
   * @returns Observable con true si se eliminó correctamente
   */
  delete(collection: string, id: string): Observable<boolean> {
    const key = `${collection}:${id}`;
    const existed = this.storage.has(key);
    this.storage.delete(key);
    return of(existed).pipe(delay(50));
  }

  /**
   * Recupera todos los registros de una colección.
   * @param collection Nombre de la colección/tabla
   * @returns Observable con array de registros
   */
  findAll(collection: string): Observable<Record<string, unknown>[]> {
    const results: Record<string, unknown>[] = [];
    const prefix = `${collection}:`;
    
    this.storage.forEach((value, key) => {
      if (key.startsWith(prefix)) {
        results.push({ ...value });
      }
    });
    
    return of(results).pipe(delay(50));
  }

  /**
   * Verifica si existe un registro con el identificador dado.
   * @param collection Nombre de la colección/tabla
   * @param id Identificador a verificar
   * @returns Observable con true si existe
   */
  existsById(collection: string, id: string): Observable<boolean> {
    const key = `${collection}:${id}`;
    return of(this.storage.has(key)).pipe(delay(50));
  }

  /**
   * Limpia todos los datos de la base de datos (útil para testing).
   */
  clear(): void {
    this.storage.clear();
  }
}