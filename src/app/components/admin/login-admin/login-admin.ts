import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth';  // ✅ Cambiar el import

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
    private authService: AuthService  // ✅ Cambiar aquí
  ) {}

  onLogin(): void {
    if (!this.username.trim() || !this.password.trim()) {
      this.errorMessage = 'Por favor complete todos los campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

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
        this.authService.setAdmin(true);  // ✅ Cambiar aquí
        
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

  clearError(): void {
    this.errorMessage = '';
  }
}