// bolsa-trabajo-admin.component.ts
import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { TrabajoService } from '../../../services/trabajo';
import Trabajo from '../../../interfaces/trabajos.interface';

@Component({
  selector: 'app-bolsa-trabajo-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './bolsa-trabajo-admin.html',
  styleUrl: './bolsa-trabajo-admin.css',
})
export class BolsaTrabajoAdmin implements OnInit, OnDestroy {
  
  // Signal para controlar el estado del menú
  menuOpen = signal<boolean>(false);
  
  // Signal para el estado de carga
  cargando = signal<boolean>(true);

  // Lista completa de trabajos
  vacantes = signal<Trabajo[]>([]);

  // Lista filtrada de trabajos
  vacantesFiltradas = signal<Trabajo[]>([]);

  // Término de búsqueda
  terminoBusqueda: string = '';

  // Suscripción a Firestore
  private trabajosSubscription?: Subscription;

  constructor(
    private trabajoService: TrabajoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarTrabajos();
  }

  ngOnDestroy(): void {
    // Desuscribirse al destruir el componente
    if (this.trabajosSubscription) {
      this.trabajosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los trabajos desde Firestore en tiempo real
   */
  private cargarTrabajos(): void {
    this.cargando.set(true);

    this.trabajosSubscription = this.trabajoService.obtenerTrabajos().subscribe({
      next: (data: Trabajo[]) => {
        console.log('Trabajos recibidos:', data);
        
        // Ordenar alfabéticamente por nombre
        const trabajosOrdenados = this.ordenarAlfabeticamente(data);
        
        this.vacantes.set(trabajosOrdenados);
        this.vacantesFiltradas.set(trabajosOrdenados);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al cargar trabajos:', error);
        this.cargando.set(false);
      }
    });
  }

  /**
   * Ordena los trabajos alfabéticamente por nombre
   */
  private ordenarAlfabeticamente(trabajos: Trabajo[]): Trabajo[] {
    return trabajos.sort((a, b) => {
      const nombreA = a.nombre.toLowerCase();
      const nombreB = b.nombre.toLowerCase();
      
      if (nombreA < nombreB) return -1;
      if (nombreA > nombreB) return 1;
      return 0;
    });
  }

  /**
   * Filtra los trabajos según el término de búsqueda
   */
  filtrarVacantes(): void {
    const termino = this.terminoBusqueda.toLowerCase().trim();

    if (termino === '') {
      // Si no hay búsqueda, mostrar todos
      this.vacantesFiltradas.set(this.vacantes());
    } else {
      // Filtrar por nombre, dirección o descripción que contenga el término
      const filtradas = this.vacantes().filter(trabajo =>
        trabajo.nombre.toLowerCase().includes(termino) ||
        trabajo.direccion.toLowerCase().includes(termino) ||
        trabajo.descripcion.toLowerCase().includes(termino)
      );
      
      this.vacantesFiltradas.set(filtradas);
    }
  }

  /**
   * Navega a la página de agregar trabajo
   */
  irAAgregar(): void {
    this.router.navigate(['/admin/agregar-bolsa-trabajo-admin']);
  }

  /**
   * Navega a la página de editar trabajo
   */
  irAEditar(id: string): void {
    this.router.navigate(['/admin/editar-bolsa-trabajo-admin', id]);
  }
}