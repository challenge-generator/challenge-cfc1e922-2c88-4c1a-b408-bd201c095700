import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from './core/services/user.service';
import { User } from './shared/models/user.model';
import { CreateUserRequest } from './shared/models/create-user-request.model';
import { UserResponse } from './shared/models/user-response.model';
import { UserController, HttpResponse } from './presentation/controllers/user.controller';
import { DatabaseClient } from './infrastructure/adapters/database.client';
import { UserRepository } from './infrastructure/repositories/user.repository';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>Banco App - Gestión de Cuentas</h1>
        <nav class="app-nav">
          <button (click)="showUsers = true" [class.active]="showUsers">Usuarios</button>
          <button (click)="showUsers = false" [class.active]="!showUsers">Cuentas</button>
        </nav>
      </header>
      
      <main class="app-content">
        <section *ngIf="showUsers" class="users-section">
          <h2>Gestión de Usuarios</h2>
          
          <div class="user-form" *ngIf="showCreateForm">
            <h3>Crear Nuevo Usuario</h3>
            <form (ngSubmit)="onCreateUser()">
              <div class="form-group">
                <label for="username">Usuario:</label>
                <input type="text" id="username" [(ngModel)]="newUser.username" name="username" required>
              </div>
              <div class="form-group">
                <label for="email">Email:</label>
                <input type="email" id="email" [(ngModel)]="newUser.email" name="email" required>
              </div>
              <div class="form-group">
                <label for="password">Contraseña:</label>
                <input type="password" id="password" [(ngModel)]="newUser.password" name="password" required>
              </div>
              <div class="form-group">
                <label for="firstName">Nombre:</label>
                <input type="text" id="firstName" [(ngModel)]="newUser.firstName" name="firstName" required>
              </div>
              <div class="form-group">
                <label for="lastName">Apellido:</label>
                <input type="text" id="lastName" [(ngModel)]="newUser.lastName" name="lastName" required>
              </div>
              <div class="form-actions">
                <button type="submit" class="btn-primary">Crear</button>
                <button type="button" (click)="showCreateForm = false" class="btn-secondary">Cancelar</button>
              </div>
            </form>
          </div>
          
          <div class="users-list">
            <div class="list-header">
              <h3>Usuarios Registrados</h3>
              <button (click)="showCreateForm = true" class="btn-primary">+ Nuevo Usuario</button>
            </div>
            
            <div *ngIf="loading" class="loading">Cargando usuarios...</div>
            <div *ngIf="errorMessage" class="error-message">{{ errorMessage }}</div>
            
            <table *ngIf="!loading && users.length > 0" class="users-table">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Nombre Completo</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let user of users">
                  <td>{{ user.username }}</td>
                  <td>{{ user.email }}</td>
                  <td>{{ user.getFullName() }}</td>
                  <td>
                    <span class="status-badge" [class.active]="user.isActive" [class.inactive]="!user.isActive">
                      {{ user.isActive ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                  <td class="actions">
                    <button (click)="viewUser(user)" class="btn-icon">Ver</button>
                    <button (click)="deleteUser(user)" class="btn-icon btn-danger">Eliminar</button>
                  </td>
                </tr>
              </tbody>
            </table>
            
            <div *ngIf="!loading && users.length === 0" class="empty-state">
              No hay usuarios registrados. Crea el primer usuario.
            </div>
          </div>
        </section>
        
        <section *ngIf="!showUsers" class="accounts-section">
          <h2>Gestión de Cuentas</h2>
          <div class="placeholder-content">
            <p>Selecciona una cuenta para ver los detalles</p>
            <div class="account-cards">
              <div class="account-card">
                <div class="account-type">Cuenta Corriente</div>
                <div class="account-balance">$ 0.00</div>
              </div>
              <div class="account-card">
                <div class="account-type">Cuenta de Ahorros</div>
                <div class="account-balance">$ 0.00</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer class="app-footer">
        <p>&copy; 2024 Banco App - Sistema de Gestión</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    }
    
    .app-header {
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      color: white;
      padding: 1.5rem 2rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
    
    .app-header h1 {
      margin: 0 0 1rem 0;
      font-size: 1.75rem;
      font-weight: 600;
    }
    
    .app-nav {
      display: flex;
      gap: 0.5rem;
    }
    
    .app-nav button {
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: white;
      padding: 0.625rem 1.25rem;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-weight: 500;
    }
    
    .app-nav button:hover {
      background: rgba(255, 255, 255, 0.25);
    }
    
    .app-nav button.active {
      background: white;
      color: #1e3c72;
    }
    
    .app-content {
      flex: 1;
      padding: 2rem;
      background-color: #f5f7fa;
    }
    
    .users-section h2, .accounts-section h2 {
      color: #1e3c72;
      margin: 0 0 1.5rem 0;
      font-size: 1.5rem;
    }
    
    .user-form {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      margin-bottom: 2rem;
    }
    
    .user-form h3 {
      margin: 0 0 1rem 0;
      color: #333;
    }
    
    .form-group {
      margin-bottom: 1rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.375rem;
      color: #555;
      font-weight: 500;
    }
    
    .form-group input {
      width: 100%;
      padding: 0.625rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      box-sizing: border-box;
    }
    
    .form-group input:focus {
      outline: none;
      border-color: #2a5298;
      box-shadow: 0 0 0 3px rgba(42, 82, 152, 0.1);
    }
    
    .form-actions {
      display: flex;
      gap: 0.75rem;
      margin-top: 1.25rem;
    }
    
    .btn-primary {
      background: #2a5298;
      color: white;
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.2s ease;
    }
    
    .btn-primary:hover {
      background: #1e3c72;
    }
    
    .btn-secondary {
      background: #6c757d;
      color: white;
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.2s ease;
    }
    
    .btn-secondary:hover {
      background: #5a6268;
    }
    
    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    
    .list-header h3 {
      margin: 0;
      color: #333;
    }
    
    .loading {
      text-align: center;
      padding: 2rem;
      color: #666;
    }
    
    .error-message {
      background: #f8d7da;
      color: #721c24;
      padding: 0.75rem;
      border-radius: 4px;
      margin-bottom: 1rem;
      border: 1px solid #f5c6cb;
    }
    
    .users-table {
      width: 100%;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    
    .users-table thead {
      background: #f8f9fa;
    }
    
    .users-table th {
      padding: 1rem;
      text-align: left;
      font-weight: 600;
      color: #495057;
      border-bottom: 2px solid #dee2e6;
    }
    
    .users-table td {
      padding: 1rem;
      border-bottom: 1px solid #dee2e6;
    }
    
    .users-table tbody tr:hover {
      background: #f8f9fa;
    }
    
    .status-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .status-badge.active {
      background: #d4edda;
      color: #155724;
    }
    
    .status-badge.inactive {
      background: #f8d7da;
      color: #721c24;
    }
    
    .actions {
      display: flex;
      gap: 0.5rem;
    }
    
    .btn-icon {
      background: #e9ecef;
      border: none;
      padding: 0.375rem 0.75rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
      transition: background 0.2s ease;
    }
    
    .btn-icon:hover {
      background: #dee2e6;
    }
    
    .btn-icon.btn-danger {
      background: #f8d7da;
      color: #721c24;
    }
    
    .btn-icon.btn-danger:hover {
      background: #f5c6cb;
    }
    
    .empty-state {
      text-align: center;
      padding: 3rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      color: #6c757d;
    }
    
    .placeholder-content {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    
    .placeholder-content p {
      color: #6c757d;
      margin-bottom: 1.5rem;
    }
    
    .account-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    
    .account-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .account-type {
      font-size: 0.875rem;
      opacity: 0.9;
      margin-bottom: 0.5rem;
    }
    
    .account-balance {
      font-size: 1.75rem;
      font-weight: 600;
    }
    
    .app-footer {
      background: #333;
      color: white;
      text-align: center;
      padding: 1rem;
      font-size: 0.875rem;
    }
  `]
})
export class AppComponent implements OnInit {
  showUsers = true;
  showCreateForm = false;
  loading = false;
  errorMessage = '';
  users: User[] = [];
  
  newUser: CreateUserRequest = {
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  };

  private userController: UserController;

  constructor(private userService: UserService) {
    const databaseClient = new DatabaseClient();
    const userRepository = new UserRepository(databaseClient);
    this.userController = new UserController(userRepository);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.userService.findAll().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Error al cargar usuarios: ' + err.message;
        this.loading = false;
      }
    });
  }

  onCreateUser(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.userController.createUser(this.newUser).subscribe({
      next: (response: HttpResponse<UserResponse>) => {
        if (response.status >= 200 && response.status < 300 && response.data) {
          const user = User.fromPlainObject({
            id: response.data.id,
            username: response.data.username,
            email: response.data.email,
            password: this.newUser.password,
            firstName: response.data.firstName,
            lastName: response.data.lastName,
            isActive: response.data.isActive,
            createdAt: response.data.createdAt,
            updatedAt: response.data.updatedAt
          });
          this.users = [...this.users, user];
          this.showCreateForm = false;
          this.resetForm();
        } else {
          this.errorMessage = response.error || 'Error al crear usuario';
        }
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Error al crear usuario: ' + err.message;
        this.loading = false;
      }
    });
  }

  viewUser(user: User): void {
    alert(`Usuario: ${user.getFullName()}\nEmail: ${user.email}\nEstado: ${user.isActive ? 'Activo' : 'Inactivo'}`);
  }

  deleteUser(user: User): void {
    if (!confirm(`¿Estás seguro de eliminar al usuario ${user.username}?`)) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.userService.delete(user.getId()).subscribe({
      next: (deleted) => {
        if (deleted) {
          this.users = this.users.filter(u => u.getId() !== user.getId());
        }
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Error al eliminar usuario: ' + err.message;
        this.loading = false;
      }
    });
  }

  private validateForm(): boolean {
    if (!this.newUser.username || !this.newUser.email || !this.newUser.password ||
        !this.newUser.firstName || !this.newUser.lastName) {
      this.errorMessage = 'Todos los campos son requeridos';
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.newUser.email)) {
      this.errorMessage = 'El email no es válido';
      return false;
    }

    if (this.newUser.password.length < 6) {
      this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
      return false;
    }

    return true;
  }

  private resetForm(): void {
    this.newUser = {
      username: '',
      email: '',
      password: '',
      firstName: '',
      lastName: ''
    };
  }
}