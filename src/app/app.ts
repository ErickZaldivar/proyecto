import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  constructor(private router: Router) {}

  menuOpen = false;
  searchTerm = '';
  filteredMenu: any[] = [];

  menuItems = [
    { label: 'Negocios afiliados', path: '/negocios-afiliados' },
    { label: 'Medicamentos disponibles', path: '/medicamentos-disponibles' },
    { label: 'Negocios incluyentes', path: '/negocios-incluyentes' },
    { label: 'Bolsa de trabajo', path: '/bolsa-trabajo' },
    { label: 'Se mis ojos', path: '/se-mis-ojos' },
    { label: 'Contactanos', path: '/contactanos' },
    { label: 'Servicio social', path: '/servicio-social' },
    { label: 'Descarga de libro', path: '/descarga-libro' }
  ];

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  filterMenu() {
    const query = this.searchTerm.toLowerCase();
    
    if (!query) {
      this.filteredMenu = [];
      return;
    }

    this.filteredMenu = this.menuItems.filter(item =>
      item.label.toLowerCase().includes(query)
    );
  }

  navigate(item: any) {
    this.router.navigate([item.path]);
    this.filteredMenu = [];
    this.searchTerm = '';
    this.menuOpen = false; // NUEVO: cerrar menú en móvil al navegar
  }

  executeSearch() {
    if (this.filteredMenu.length > 0) {
      this.navigate(this.filteredMenu[0]);
    }
  }
}
