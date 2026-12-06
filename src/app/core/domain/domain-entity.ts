// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Observable } from 'rxjs';

/**
 * Clase abstracta base para todas las entidades de dominio.
 * Aplica los principios de abstracción y encapsulamiento.
 * @param T Tipo del identificador de la entidad
 */
export abstract class DomainEntity<T> {
  protected readonly id: T;

  /**
   * Constructor protegido para evitar instanciación directa.
   * Obliga a las clases derivadas a definir su propia lógica de validación.
   * @param id Identificador de la entidad
   */
  protected constructor(id: T) {
    if (id === null || id === undefined) {
      throw new Error('Entity ID cannot be null or undefined');
    }
    this.id = id;
  }

  /**
   * Método abstracto que debe ser implementado por las clases derivadas.
   * Define la lógica de validación específica de cada entidad.
   * @returns true si la entidad es válida, false en caso contrario
   */
  abstract validate(): boolean;

  /**
   * Obtiene el identificador de la entidad.
   * @returns El identificador de tipo T
   */
  getId(): T {
    return this.id;
  }

  /**
   * Verifica si la entidad tiene un identificador válido.
   * @returns true si el ID es válido, false en caso contrario
   */
  protected hasValidId(): boolean {
    throw new Error('TODO(reto): hasValidId');
  }

  /**
   * Compara dos entidades por su identificador.
   * @param other Otra entidad a comparar
   * @returns true si los identificadores son iguales
   */
  equals(other: DomainEntity<T>): boolean {
    throw new Error('TODO(reto): equals');
  }

  /**
   * Método abstracto para convertir la entidad a un objeto plano.
   * Las clases derivadas deben implementar su propia serialización.
   * @returns Objeto con las propiedades de la entidad
   */
  abstract toPlainObject(): Record<string, unknown>;
}