import { Component, HostListener } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  constructor(private router: Router) {}

  menuOpen = false;
  searchTerm = '';
  filteredMenu: any[] = [];
  showDropdown = false;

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
    const query = this.searchTerm.toLowerCase().trim();
    
    if (!query) {
      this.filteredMenu = [];
      this.showDropdown = false;
      return;
    }

    this.filteredMenu = this.menuItems.filter(item =>
      item.label.toLowerCase().includes(query)
    );
    
    this.showDropdown = this.filteredMenu.length > 0;
  }

  navigate(item: any) {
    this.router.navigate([item.path]);
    this.filteredMenu = [];
    this.searchTerm = '';
    this.showDropdown = false;
    this.menuOpen = false;
  }

  executeSearch() {
    if (this.filteredMenu.length > 0) {
      this.navigate(this.filteredMenu[0]);
    } else if (this.searchTerm.trim()) {
      // Opcional: mostrar mensaje si no hay coincidencias
      console.log('No se encontraron resultados para:', this.searchTerm);
    }
  }

  closeDropdown() {
    this.showDropdown = false;
  }

  // Cerrar dropdown al presionar ESC - CORREGIDO
  @HostListener('document:keydown.escape')
  onEscapeKey() {
    this.closeDropdown();
  }

  // Cerrar dropdown al hacer clic fuera
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const searchWrapper = document.querySelector('.search-wrapper');
    
    if (searchWrapper && !searchWrapper.contains(target)) {
      this.closeDropdown();
    }
  }
}