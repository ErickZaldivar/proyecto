import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-login-admin',
  templateUrl: './login-admin.html',
  styleUrls: ['./login-admin.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class LoginAdmin {
  username: string = '';
  password: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false;
  errorMessage: string = '';

  constructor(
    private router: Router,
    private auth: Auth
  ) {}

  onLogin(): void {
    // Validar campos
    if (!this.username.trim() || !this.password.trim()) {
      this.errorMessage = 'Por favor complete todos los campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Simular llamada a API
    setTimeout(() => {
      const validUsers = [
        { username: 'admin.pharma', password: 'Secure2024!' },
        { username: 'farmacia.admin', password: 'PharmaSystem#' },
        { username: 'gerente.sistema', password: 'Admin123!' }
      ];

      const isValid = validUsers.some(user => 
        user.username === this.username && user.password === this.password
      );

      if (isValid) {
        // 1. Establecer estado de administrador
        this.auth.setAdmin(true);
        
        // 2. Redirigir al dashboard de admin
        this.router.navigate(['/admin/home-admin'])
          .then(success => {
            if (success) {
              console.log('Login exitoso, redirigiendo a dashboard');
            } else {
              console.error('Error en la redirección');
            }
            this.isLoading = false;
          })
          .catch(error => {
            console.error('Error al redirigir:', error);
            this.isLoading = false;
          });
          
      } else {
        this.errorMessage = 'Usuario o contraseña incorrectos';
        this.isLoading = false;
      }
    }, 1500);
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Método para limpiar mensajes de error
  clearError(): void {
    this.errorMessage = '';
  }
}