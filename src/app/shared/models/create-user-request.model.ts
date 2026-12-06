/**
 * Modelo de solicitud para la creación de usuarios.
 * Representa los datos que el cliente envía al endpoint de creación.
 */
export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}