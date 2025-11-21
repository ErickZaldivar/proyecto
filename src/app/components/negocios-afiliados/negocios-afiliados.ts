// medicamentos-admin.component.ts
import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ConvenioService } from '../../services/convenio';
import Convenio from '../../interfaces/convenio.interface';

@Component({
  selector: 'app-convenios-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './negocios-afiliados.html',
  styleUrl: './negocios-afiliados.css',
})
export class NegociosAfiliados implements OnInit, OnDestroy {
  
  // Signal para el estado de carga
  cargando = signal<boolean>(true);

  // Lista completa de medicamentos
  convenios = signal<Convenio[]>([]);

  // Lista filtrada de medicamentos
  conveniosFiltrados = signal<Convenio[]>([]);

  // Término de búsqueda
  terminoBusqueda: string = '';

  // Suscripción a Firestore
  private conveniosSubscription?: Subscription;

  constructor(
    private conveniosService: ConvenioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarConvenios();
  }

  ngOnDestroy(): void {
    // Desuscribirse al destruir el componente
    if (this.conveniosSubscription) {
      this.conveniosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los medicamentos desde Firestore en tiempo real
   */
  private cargarConvenios(): void {
    this.cargando.set(true);

    this.conveniosSubscription = this.conveniosService.obtenerConvenios().subscribe({
      next: (data: Convenio[]) => {
        console.log('Convenios recibidos:', data);
        
        // Ordenar alfabéticamente por nombre
        const conveniosOrdenados = this.ordenarAlfabeticamente(data);
        
        this.convenios.set(conveniosOrdenados);
        this.conveniosFiltrados.set(conveniosOrdenados);
        this.cargando.set(false);
      },
      
    });
  }

  /**
   * Ordena los medicamentos alfabéticamente por nombre
   */
  private ordenarAlfabeticamente(convenios: Convenio[]): Convenio[] {
    return convenios.sort((a, b) => {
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
  filtrarConvenios(): void {
    const termino = this.terminoBusqueda.toLowerCase().trim();

    if (termino === '') {
      // Si no hay búsqueda, mostrar todos
      this.conveniosFiltrados.set(this.convenios());
    } else {
      // Filtrar por nombre que contenga el término
      const filtrados = this.convenios().filter(convenio =>
        convenio.nombre.toLowerCase().includes(termino)
      );
      
      this.conveniosFiltrados.set(filtrados);
    }
  }

  /**
   * Navega a la página de agregar medicamento
   */
  irAAgregar(): void {
    this.router.navigate(['/admin/agregar-convenios-admin']);
  }

  /**
   * Navega a la página de editar medicamento
   */
  irAEditar(id: string): void {
    this.router.navigate(['/admin/editar-convenios-admin', id]);
  }
}