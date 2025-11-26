import { Component, signal, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';
import { TrabajoService } from '../../../services/trabajo';
import Trabajo from '../../../interfaces/trabajos.interface';

@Component({
  selector: 'app-editar-trabajo',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './editar-bolsa-trabajo-admin.html',
  styleUrl: './editar-bolsa-trabajo-admin.css',
})
export class EditarBolsaTrabajoAdmin implements OnInit, OnDestroy {

  @ViewChild('modalExito') modalExito!: MensajeExito;

  menuOpen = signal<boolean>(false);
  enviando = signal<boolean>(false);
  cargando = signal<boolean>(true);

  formulario = {
    empresa: '',
    direccion: '',
    descripcion: ''
  };

  trabajoId: string = '';
  private trabajosSubscription?: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private trabajoService: TrabajoService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.trabajoId = params['id'];
        this.cargarTrabajo();
      } else {
        alert('No se proporcionó un ID de trabajo');
        this.router.navigate(['/admin/trabajos-admin']);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.trabajosSubscription) {
      this.trabajosSubscription.unsubscribe();
    }
  }

  private cargarTrabajo(): void {
    this.cargando.set(true);

    this.trabajosSubscription = this.trabajoService.obtenerTrabajos().subscribe({
      next: (trabajos: Trabajo[]) => {
        const trabajo = trabajos.find(t => t.id === this.trabajoId);

        if (trabajo) {
          this.formulario = {
            empresa: trabajo.nombre || '',
            direccion: trabajo.direccion || '',
            descripcion: trabajo.descripcion || ''
          };
          this.cargando.set(false);
        } else {
          alert('Trabajo no encontrado');
          this.router.navigate(['/admin/trabajos-admin']);
        }
      },
    });
  }

  toggleMenu(): void {
    this.menuOpen.update(v => !v);
    const btn = document.querySelector('.menu-toggle');
    if (btn) btn.setAttribute('aria-expanded', this.menuOpen().toString());
  }

  onSubmit(): void {
    if (this.validarFormulario()) {
      this.enviando.set(true);

      const datosActualizados: Partial<Trabajo> = {
        nombre: this.formulario.empresa.trim(),
        direccion: this.formulario.direccion.trim(),
        descripcion: this.formulario.descripcion.trim()
      };

      this.trabajoService.actualizarTrabajo(this.trabajoId, datosActualizados)
        .then(() => {
          this.enviando.set(false);
          this.mostrarMensajeExito('actualizado');
        })
        .catch(error => {
          console.error('Error al actualizar trabajo:', error);
          this.enviando.set(false);
          alert('Error al actualizar el trabajo.');
        });
    }
  }

  eliminarTrabajo(event: Event): void {
    event.preventDefault();

    const confirmar = confirm(
      `¿Seguro que deseas eliminar el trabajo de "${this.formulario.empresa}"?\nEsta acción no se puede deshacer.`
    );

    if (confirmar) {
      this.enviando.set(true);

      this.trabajoService.eliminarTrabajo(this.trabajoId)
        .then(() => {
          this.enviando.set(false);
          this.mostrarMensajeExito('eliminado');
        })
        .catch(error => {
          console.error('Error al eliminar trabajo:', error);
          this.enviando.set(false);
          alert('Error al eliminar el trabajo.');
        });
    }
  }

  private mostrarMensajeExito(accion: 'actualizado' | 'eliminado'): void {
    let titulo = '';
    let mensaje = '';

    switch (accion) {
      case 'actualizado':
        titulo = '¡Trabajo Actualizado!';
        mensaje = 'Los cambios se guardaron correctamente.';
        break;
      case 'eliminado':
        titulo = '¡Trabajo Eliminado!';
        mensaje = 'El trabajo ha sido eliminado correctamente.';
        break;
    }

    this.modalExito.abrir({
      titulo,
      mensaje,
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/trabajos-admin'
    });
  }

  private validarFormulario(): boolean {
    if (!this.formulario.empresa.trim()) {
      alert('Ingresa el nombre de la empresa.');
      return false;
    }
    if (!this.formulario.direccion.trim()) {
      alert('Ingresa la dirección.');
      return false;
    }
    if (!this.formulario.descripcion.trim()) {
      alert('Ingresa la descripción del trabajo.');
      return false;
    }
    return true;
  }
}
