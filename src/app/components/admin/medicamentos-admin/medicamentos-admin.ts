// medicamentos-admin.component.ts
import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MedicamentosService } from '../../../services/medicamentos';
import Medicamento from '../../../interfaces/medicamentos.interface';

@Component({
  selector: 'app-medicamentos-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './medicamentos-admin.html',
  styleUrl: './medicamentos-admin.css',
})
export class MedicamentosAdmin implements OnInit, OnDestroy {
  
  // Signal para controlar el estado del menú
  menuOpen = signal<boolean>(false);
  
  // Signal para el estado de carga
  cargando = signal<boolean>(true);

  // Lista completa de medicamentos
  medicamentos = signal<Medicamento[]>([]);

  // Lista filtrada de medicamentos
  medicamentosFiltrados = signal<Medicamento[]>([]);

  // Término de búsqueda
  terminoBusqueda: string = '';

  // Suscripción a Firestore
  private medicamentosSubscription?: Subscription;

  constructor(
    private medicamentosService: MedicamentosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarMedicamentos();
  }

  ngOnDestroy(): void {
    // Desuscribirse al destruir el componente
    if (this.medicamentosSubscription) {
      this.medicamentosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los medicamentos desde Firestore en tiempo real
   */
  private cargarMedicamentos(): void {
    this.cargando.set(true);

    this.medicamentosSubscription = this.medicamentosService.getMedicamentos().subscribe({
      next: (data: Medicamento[]) => {
        console.log('Medicamentos recibidos:', data);
        
        // Ordenar alfabéticamente por nombre
        const medicamentosOrdenados = this.ordenarAlfabeticamente(data);
        
        this.medicamentos.set(medicamentosOrdenados);
        this.medicamentosFiltrados.set(medicamentosOrdenados);
        this.cargando.set(false);
      },
      
    });
  }

  /**
   * Ordena los medicamentos alfabéticamente por nombre
   */
  private ordenarAlfabeticamente(medicamentos: Medicamento[]): Medicamento[] {
    return medicamentos.sort((a, b) => {
      const nombreA = a.nombre.toLowerCase();
      const nombreB = b.nombre.toLowerCase();
      
      if (nombreA < nombreB) return -1;
      if (nombreA > nombreB) return 1;
      return 0;
    });
  }

  /**
   * Filtra los medicamentos según el término de búsqueda
   */
  filtrarMedicamentos(): void {
    const termino = this.terminoBusqueda.toLowerCase().trim();

    if (termino === '') {
      // Si no hay búsqueda, mostrar todos
      this.medicamentosFiltrados.set(this.medicamentos());
    } else {
      // Filtrar por nombre que contenga el término
      const filtrados = this.medicamentos().filter(medicamento =>
        medicamento.nombre.toLowerCase().includes(termino)
      );
      
      this.medicamentosFiltrados.set(filtrados);
    }
  }

  /**
   * Navega a la página de agregar medicamento
   */
  irAAgregar(): void {
    this.router.navigate(['/admin/agregar-medicamentos-admin']);
  }

  /**
   * Navega a la página de editar medicamento
   */
  irAEditar(id: string): void {
    this.router.navigate(['/admin/editar-medicamentos-admin', id]);
  }
}