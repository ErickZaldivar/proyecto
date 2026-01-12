// voluntarios-admin.component.ts
import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { VoluntuarioService } from '../../../services/voluntuario';
import Voluntuario from '../../../interfaces/voluntuario.interface';

@Component({
  selector: 'app-voluntarios-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './voluntuarios-admin.html',
  styleUrl: './voluntuarios-admin.css',
})
export class VoluntariosAdmin implements OnInit, OnDestroy {
  
  // Signal para controlar el estado del menú
  menuOpen = signal<boolean>(false);
  
  // Signal para el estado de carga
  cargando = signal<boolean>(true);

  // Lista completa de voluntarios
  voluntarios = signal<Voluntuario[]>([]);

  // Lista filtrada de voluntarios
  voluntariosFiltrados = signal<Voluntuario[]>([]);

  // Término de búsqueda
  terminoBusqueda: string = '';

  // Suscripción a Firestore
  private voluntariosSubscription?: Subscription;

  constructor(
    private voluntuarioService: VoluntuarioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarVoluntarios();
  }

  ngOnDestroy(): void {
    // Desuscribirse al destruir el componente
    if (this.voluntariosSubscription) {
      this.voluntariosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los voluntarios desde Firestore en tiempo real
   */
  private cargarVoluntarios(): void {
    this.cargando.set(true);

    this.voluntariosSubscription = this.voluntuarioService.obtenerVoluntuarios().subscribe({
      next: (data: Voluntuario[]) => {
        console.log('Voluntarios recibidos:', data);
        
        // Ordenar alfabéticamente por nombre
        const voluntariosOrdenados = this.ordenarAlfabeticamente(data);
        
        this.voluntarios.set(voluntariosOrdenados);
        this.voluntariosFiltrados.set(voluntariosOrdenados);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al cargar voluntarios:', error);
        this.cargando.set(false);
      }
    });
  }

  /**
   * Ordena los voluntarios alfabéticamente por nombre completo
   */
  private ordenarAlfabeticamente(voluntarios: Voluntuario[]): Voluntuario[] {
    return voluntarios.sort((a, b) => {
      const nombreCompletoA = `${a.nombre} ${a.apellidoPaterno} ${a.apellidoMaterno}`.toLowerCase();
      const nombreCompletoB = `${b.nombre} ${b.apellidoPaterno} ${b.apellidoMaterno}`.toLowerCase();
      
      if (nombreCompletoA < nombreCompletoB) return -1;
      if (nombreCompletoA > nombreCompletoB) return 1;
      return 0;
    });
  }

  /**
   * Filtra los voluntarios según el término de búsqueda
   */
  filtrarVoluntarios(): void {
    const termino = this.terminoBusqueda.toLowerCase().trim();

    if (termino === '') {
      // Si no hay búsqueda, mostrar todos
      this.voluntariosFiltrados.set(this.voluntarios());
    } else {
      // Filtrar por nombre completo, email o teléfono
      const filtrados = this.voluntarios().filter(voluntario => {
        const nombreCompleto = `${voluntario.nombre} ${voluntario.apellidoPaterno} ${voluntario.apellidoMaterno}`.toLowerCase();
        const email = voluntario.email?.toLowerCase() || '';
        const telefono = voluntario.telefono?.toString() || '';
        
        return nombreCompleto.includes(termino) ||
               email.includes(termino) ||
               telefono.includes(termino);
      });
      
      this.voluntariosFiltrados.set(filtrados);
    }
  }

  /**
   * Navega a la página de agregar voluntario
   */
  irAAgregar(): void {
    this.router.navigate(['/admin/agregar-voluntario-admin']);
  }

  /**
   * Navega a la página de editar voluntario
   */
  irAEditar(id: string): void {
    this.router.navigate(['/admin/editar-voluntario-admin', id]);
  }
}