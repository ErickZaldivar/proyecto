// trabajos-admin.component.ts
import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { TrabajoService } from '../../../services/trabajo';
import Trabajo from '../../../interfaces/trabajos.interface';

@Component({
  selector: 'app-trabajos-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './bolsa-trabajo-admin.html',
  styleUrl: './bolsa-trabajo-admin.css',
})
export class BolsaTrabajoAdmin implements OnInit, OnDestroy {
  
  // Signal de carga
  cargando = signal<boolean>(true);

  // Lista completa de trabajos
  trabajos = signal<Trabajo[]>([]);

  // Lista filtrada de trabajos
  trabajosFiltrados = signal<Trabajo[]>([]);

  // Término de búsqueda
  terminoBusqueda: string = '';

  // Suscripción a Firestore
  private trabajosSubscription?: Subscription;

  constructor(
    private trabajosService: TrabajoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarTrabajos();
  }

  ngOnDestroy(): void {
    if (this.trabajosSubscription) {
      this.trabajosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los trabajos desde Firestore en tiempo real
   */
  private cargarTrabajos(): void {
    this.cargando.set(true);

    this.trabajosSubscription = this.trabajosService.obtenerTrabajos().subscribe({
      next: (data: Trabajo[]) => {
        console.log('Trabajos recibidos:', data);

        const trabajosOrdenados = this.ordenarAlfabeticamente(data);

        this.trabajos.set(trabajosOrdenados);
        this.trabajosFiltrados.set(trabajosOrdenados);
        this.cargando.set(false);
      },
    });
  }

  /**
   * Ordena los trabajos alfabéticamente por nombre del puesto
   */
  private ordenarAlfabeticamente(trabajos: Trabajo[]): Trabajo[] {
    return trabajos.sort((a, b) => {
      const tituloA = a.nombre.toLowerCase();
      const tituloB = b.nombre.toLowerCase();

      if (tituloA < tituloB) return -1;
      if (tituloA > tituloB) return 1;
      return 0;
    });
  }

  /**
   * Filtra los trabajos por nombre del puesto
   */
  filtrarTrabajos(): void {
    const termino = this.terminoBusqueda.toLowerCase().trim();

    if (termino === '') {
      this.trabajosFiltrados.set(this.trabajos());
    } else {
      const filtrados = this.trabajos().filter(trabajo =>
        trabajo.nombre.toLowerCase().includes(termino)
      );
      
      this.trabajosFiltrados.set(filtrados);
    }
  }

  /**
   * Navega a la pantalla de agregar trabajo
   */
  irAAgregar(): void {
    this.router.navigate(['/admin/agregar-bolsa-trabajo-admin']);
  }

  /**
   * Navega a la pantalla de editar trabajo
   */
  irAEditar(id: string): void {
    this.router.navigate(['/admin/editar-bolsa-trabajo-admin', id]);
  }
}
