import { Observable } from 'rxjs';

/**
 * Interfaz base abstracta para operaciones CRUD en repositorios.
 * Aplica abstracción y herencia para definir contratos comunes.
 */
export abstract class BaseRepository<T, ID> {
  /**
   * Crea una nueva entidad en el repositorio.
   * @param entity Entidad a crear
   * @returns Observable con la entidad creada
   */
  abstract create(entity: T): Observable<T>;

  /**
   * Busca una entidad por su identificador.
   * @param id Identificador de la entidad
   * @returns Observable con la entidad encontrada o null si no existe
   */
  abstract findById(id: ID): Observable<T | null>;

  /**
   * Actualiza una entidad existente.
   * @param id Identificador de la entidad a actualizar
   * @param entity Datos actualizados de la entidad
   * @returns Observable con la entidad actualizada
   */
  abstract update(id: ID, entity: T): Observable<T>;

  /**
   * Elimina una entidad por su identificador.
   * @param id Identificador de la entidad a eliminar
   * @returns Observable con un booleano indicando si la operación fue exitosa
   */
  abstract delete(id: ID): Observable<boolean>;

  /**
   * Busca todas las entidades del repositorio.
   * @returns Observable con un array de entidades
   */
  abstract findAll(): Observable<T[]>;

  /**
   * Verifica si existe una entidad con el identificador dado.
   * @param id Identificador a verificar
   * @returns Observable con un booleano indicando si existe
   */
  abstract existsById(id: ID): Observable<boolean>;
}