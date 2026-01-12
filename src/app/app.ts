import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from './services/auth';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit, OnDestroy {
  isAdmin: boolean = false;
  menuOpen: boolean = false;
  private authSubscription!: Subscription;

  constructor(private auth: Auth) {}

  ngOnInit(): void {
    // Suscribirse a cambios en el estado de autenticación
    this.authSubscription = this.auth.admin$.subscribe(
      (adminState: boolean) => {
        this.isAdmin = adminState;
        console.log('Estado admin en AppComponent:', this.isAdmin); // Para depuración
      }
    );

    // También cargar el estado inicial
    this.isAdmin = this.auth.isAdmin();
  }

  ngOnDestroy(): void {
    // Limpiar la suscripción al destruir el componente
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  // Método para cerrar sesión desde el menú (opcional)
  logout(): void {
    this.auth.cerrarSesion();
    this.menuOpen = false;
  }
}