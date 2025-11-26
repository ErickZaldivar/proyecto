import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { VoluntuarioService } from '../../../services/voluntuario';
import Voluntuario from '../../../interfaces/voluntuario.interface';

@Component({
  selector: 'app-voluntuarios-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './voluntuarios-admin.html',
  styleUrl: './voluntuarios-admin.css',
})
export class VoluntuariosAdmin implements OnInit, OnDestroy {

  // Signal de carga
  cargando = signal<boolean>(true);

  // Lista completa de voluntuarios
  voluntuarios = signal<Voluntuario[]>([]);

  // Lista filtrada de voluntuarios
  voluntuariosFiltrados = signal<Voluntuario[]>([]);

  // Término de búsqueda
  terminoBusqueda: string = '';

  // Suscripción a Firestore
  private voluntuariosSubscription?: Subscription;

  constructor(
    private voluntuarioService: VoluntuarioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarVoluntuarios();
  }

  ngOnDestroy(): void {
    if (this.voluntuariosSubscription) {
      this.voluntuariosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los voluntuarios desde Firestore en tiempo real
   */
  private cargarVoluntuarios(): void {
    this.cargando.set(true);

    this.voluntuariosSubscription = this.voluntuarioService.obtenerVoluntuarios().subscribe({
      next: (data: Voluntuario[]) => {
        console.log('Voluntuarios recibidos:', data);

        const ordenados = this.ordenarAlfabeticamente(data);

        this.voluntuarios.set(ordenados);
        this.voluntuariosFiltrados.set(ordenados);
        this.cargando.set(false);
      }
    });
  }

  /**
   * Ordena alfabéticamente por nombre completo
   */
  private ordenarAlfabeticamente(lista: Voluntuario[]): Voluntuario[] {
    return lista.sort((a, b) => {
      const nombreA = `${a.nombre} ${a.apellidoPaterno} ${a.apellidoMaterno || ''}`.toLowerCase();
      const nombreB = `${b.nombre} ${b.apellidoPaterno} ${b.apellidoMaterno || ''}`.toLowerCase();

      if (nombreA < nombreB) return -1;
      if (nombreA > nombreB) return 1;
      return 0;
    });
  }

  /**
   * Filtra voluntuarios por nombre completo
   */
  filtrarVoluntuarios(): void {
    const termino = this.terminoBusqueda.toLowerCase().trim();

    if (termino === '') {
      this.voluntuariosFiltrados.set(this.voluntuarios());
      return;
    }

    const filtrados = this.voluntuarios().filter(v => {
      const nombreCompleto = `${v.nombre} ${v.apellidoPaterno} ${v.apellidoMaterno || ''}`.toLowerCase();
      return nombreCompleto.includes(termino);
    });

    this.voluntuariosFiltrados.set(filtrados);
  }

  /**
   * Navega a pantalla de agregar
   */
  irAAgregar(): void {
    this.router.navigate(['/admin/agregar-voluntuario-admin']);
  }

  /**
   * Navega a pantalla de editar
   */
  irAEditar(id: string): void {
    this.router.navigate(['/admin/voluntuario-admin', id]);
  }

}
