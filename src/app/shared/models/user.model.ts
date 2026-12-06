import { DomainEntity } from '../../core/domain/domain-entity';

/**
 * Modelo de dominio para la entidad User.
 * Aplica encapsulamiento y abstracción de propiedades.
 */
export class User extends DomainEntity<string> {
  private _username: string;
  private _email: string;
  private _password: string;
  private _firstName: string;
  private _lastName: string;
  private _isActive: boolean;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    id: string,
    username: string,
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    isActive: boolean = true,
    createdAt: Date = new Date(),
    updatedAt: Date = new Date()
  ) {
    super(id);
    this._username = username;
    this._email = email;
    this._password = password;
    this._firstName = firstName;
    this._lastName = lastName;
    this._isActive = isActive;
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  /**
   * Valida que el usuario cumpla con las reglas de negocio.
   * @returns true si el usuario es válido
   */
  validate(): boolean {
    if (!this._username || this._username.trim().length < 3) {
      return false;
    }
    if (!this._email || !this._email.includes('@')) {
      return false;
    }
    if (!this._firstName || this._firstName.trim().length === 0) {
      return false;
    }
    if (!this._lastName || this._lastName.trim().length === 0) {
      return false;
    }
    if (!this._password || this._password.length < 6) {
      return false;
    }
    return true;
  }

  // Getters
  get username(): string {
    return this._username;
  }

  get email(): string {
    return this._email;
  }

  get firstName(): string {
    return this._firstName;
  }

  get lastName(): string {
    return this._lastName;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Setters con validación básica
  set username(value: string) {
    if (!value || value.trim().length < 3) {
      throw new Error('Username must be at least 3 characters long');
    }
    this._username = value;
    this._updatedAt = new Date();
  }

  set email(value: string) {
    if (!value || !value.includes('@')) {
      throw new Error('Invalid email format');
    }
    this._email = value;
    this._updatedAt = new Date();
  }

  set firstName(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('First name cannot be empty');
    }
    this._firstName = value;
    this._updatedAt = new Date();
  }

  set lastName(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Last name cannot be empty');
    }
    this._lastName = value;
    this._updatedAt = new Date();
  }

  set isActive(value: boolean) {
    this._isActive = value;
    this._updatedAt = new Date();
  }

  /**
   * Actualiza la contraseña del usuario.
   * @param oldPassword Contraseña actual para verificación
   * @param newPassword Nueva contraseña
   * @throws Error si la contraseña actual no coincide
   */
  updatePassword(oldPassword: string, newPassword: string): void {
    if (this._password !== oldPassword) {
      throw new Error('Current password is incorrect');
    }
    if (!newPassword || newPassword.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    this._password = newPassword;
    this._updatedAt = new Date();
  }

  /**
   * Obtiene el nombre completo del usuario.
   * @returns Nombre completo concatenado
   */
  getFullName(): string {
    return `${this._firstName} ${this._lastName}`;
  }

  /**
   * Convierte el usuario a un objeto plano para persistencia.
   * @returns Objeto con las propiedades del usuario
   */
  toPlainObject(): Record<string, unknown> {
    return {
      id: this.id,
      username: this._username,
      email: this._email,
      firstName: this._firstName,
      lastName: this._lastName,
      isActive: this._isActive,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt
    };
  }

  /**
   * Crea una instancia de User desde un objeto plano.
   * @param plainObject Objeto plano con las propiedades del usuario
   * @returns Nueva instancia de User
   */
  static fromPlainObject(plainObject: Record<string, unknown>): User {
    return new User(
      plainObject['id'] as string,
      plainObject['username'] as string,
      plainObject['email'] as string,
      plainObject['password'] as string,
      plainObject['firstName'] as string,
      plainObject['lastName'] as string,
      plainObject['isActive'] as boolean,
      new Date(plainObject['createdAt'] as string),
      new Date(plainObject['updatedAt'] as string)
    );
  }
}