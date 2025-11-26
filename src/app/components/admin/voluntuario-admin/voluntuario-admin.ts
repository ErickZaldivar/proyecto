import { Component, signal, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';
import { VoluntuarioService } from '../../../services/voluntuario';
import Voluntuario from '../../../interfaces/voluntuario.interface';

@Component({
  selector: 'app-voluntuario-admin',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './voluntuario-admin.html',
  styleUrl: './voluntuario-admin.css',
})
export class VoluntuarioAdmin implements OnInit, OnDestroy {

  @ViewChild('modalExito') modalExito!: MensajeExito;

  cargando = signal<boolean>(true);
  enviando = signal<boolean>(false);

  formulario = {
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    edad: null as number | null,
    email: '',
    telefono: null as number | null
  };

  voluntuarioId: string = '';
  private voluntuarioSubscription?: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private voluntuarioService: VoluntuarioService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.voluntuarioId = params['id'];
        this.cargarVoluntuario();
      } else {
        alert('No se proporcionó un ID de voluntuario.');
        this.router.navigate(['/admin/voluntuarios-admin']);
      }
    });
  }

  ngOnDestroy(): void {
    this.voluntuarioSubscription?.unsubscribe();
  }

  private cargarVoluntuario(): void {
    this.cargando.set(true);

    this.voluntuarioSubscription = this.voluntuarioService.obtenerVoluntuarios().subscribe({
      next: (lista: Voluntuario[]) => {
        const v = lista.find(x => x.id === this.voluntuarioId);

        if (v) {
          this.formulario = {
            nombre: v.nombre || '',
            apellidoPaterno: v.apellidoPaterno || '',
            apellidoMaterno: v.apellidoMaterno || '',
            edad: v.edad ?? null,
            email: v.email || '',
            telefono: v.telefono ?? null
          };
          this.cargando.set(false);
        } else {
          alert('Voluntuario no encontrado.');
          this.router.navigate(['/admin/voluntuarios-admin']);
        }
      },
      error: (err) => {
        console.error('Error al cargar voluntario:', err);
        this.cargando.set(false);
        alert('Error al cargar datos.');
        this.router.navigate(['/admin/voluntuarios-admin']);
      }
    });
  }

  eliminarVoluntuario(event: Event): void {
    event.preventDefault();

    const confirmar = confirm(
      `¿Seguro que deseas eliminar a "${this.formulario.nombre} ${this.formulario.apellidoPaterno}"?`
    );

    if (!confirmar) return;

    this.enviando.set(true);

    this.voluntuarioService.eliminarVoluntuario(this.voluntuarioId)
      .then(() => {
        this.enviando.set(false);
        this.mostrarMensajeExito();
      })
      .catch(err => {
        console.error('Error al eliminar voluntuario:', err);
        this.enviando.set(false);
        alert('No se pudo eliminar. Intenta de nuevo.');
      });
  }

  private mostrarMensajeExito(): void {
    this.modalExito.abrir({
      titulo: 'Voluntuario eliminado',
      mensaje: 'El registro se eliminó correctamente.',
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/voluntuarios-admin'
    });
  }

  volver(): void {
    this.router.navigate(['/admin/voluntuarios-admin']);
  }
}
