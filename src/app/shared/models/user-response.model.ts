/**
 * Modelo de respuesta para datos de usuario.
 * Representa los datos que se devuelven al cliente tras operaciones exitosas.
 */
export interface UserResponse {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}