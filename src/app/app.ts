import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from './services/auth';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  isAdmin: boolean = false;
  menuOpen: boolean = false;

  searchText: string = '';
  filteredItems: any[] = [];

  private authSubscription!: Subscription;

  // Menú usuario normal
  menuUser = [
    { label: 'Negocios afiliados', route: '/negocios-afiliados' },
    { label: 'Medicamentos disponibles', route: '/medicamentos-disponibles' },
    { label: 'Negocios incluyentes', route: '/negocios-incluyentes' },
    { label: 'Bolsa de trabajo', route: '/bolsa-trabajo' },
    { label: 'Se mis ojos', route: '/se-mis-ojos' },
    { label: 'Contactanos', route: '/contactanos' },
    { label: 'Servicio social', route: '/servicio-social' },
    { label: 'Descarga de libro', route: '/descarga-libro' }
  ];

  // Menú administrador
  menuAdmin = [
    { label: 'Medicamentos', route: '/admin/medicamentos-admin' },
    { label: 'Negocios Afiliados', route: '/admin/convenios-admin' },
    { label: 'Bolsa de Trabajo', route: '/admin/bolsa-trabajo-admin' },
    { label: 'Se mis ojos', route: '/admin/voluntuarios-admin' },
    { label: 'Cerrar sesión', route: 'logout' }
  ];

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Se mantiene actualizado si el usuario inicia/cierra sesión admin
    this.authSubscription = this.auth.admin$.subscribe(
      (adminState: boolean) => {
        this.isAdmin = adminState;
      }
    );

    // Al recargar, comprobar si ya era admin
    this.isAdmin = this.auth.isAdmin();
  }

  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  logout(): void {
    this.auth.cerrarSesion();
    this.isAdmin = false;
    this.menuOpen = false;
    this.searchText = '';
    this.filteredItems = [];
    this.router.navigate(['/home']);
  }

  onSearchChange(): void {
    const list = this.isAdmin ? this.menuAdmin : this.menuUser;
    const text = this.searchText.toLowerCase().trim();

    if (!text) {
      this.filteredItems = [];
      return;
    }

    this.filteredItems = list.filter(item =>
      item.label.toLowerCase().includes(text)
    );
  }

  selectItem(item: any): void {
    if (item.route === 'logout') {
      this.logout();
    } else {
      this.router.navigate([item.route]);
    }

    this.menuOpen = false;
    this.searchText = '';
    this.filteredItems = [];
  }
}
