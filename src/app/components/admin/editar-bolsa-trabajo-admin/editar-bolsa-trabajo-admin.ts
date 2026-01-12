// editar-bolsa-trabajo-admin.component.ts
import { Component, signal, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';
import { TrabajoService } from '../../../services/trabajo';
import Trabajo from '../../../interfaces/trabajos.interface';

@Component({
  selector: 'app-editar-bolsa-trabajo-admin',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './editar-bolsa-trabajo-admin.html',
  styleUrl: './editar-bolsa-trabajo-admin.css',
})
export class EditarBolsaTrabajoAdmin implements OnInit, OnDestroy {
  
  @ViewChild('modalExito') modalExito!: MensajeExito;

  // Signal para controlar el estado de envío
  enviando = signal<boolean>(false);

  // Signal para el estado de carga
  cargando = signal<boolean>(true);

  // Objeto del formulario
  formulario = {
    nombre: '',
    direccion: '',
    descripcion: ''
  };

  // ID del trabajo que se está editando
  trabajoId: string = '';

  // Suscripciones
  private trabajosSubscription?: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private trabajoService: TrabajoService
  ) {}

  ngOnInit(): void {
    // Obtener el ID del trabajo desde la URL
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.trabajoId = params['id'];
        this.cargarTrabajo();
      } else {
        alert('No se proporcionó un ID de trabajo');
        this.router.navigate(['/admin/bolsa-trabajo-admin']);
      }
    });
  }

  ngOnDestroy(): void {
    // Limpiar suscripciones
    if (this.trabajosSubscription) {
      this.trabajosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los datos del trabajo desde Firebase
   */
  private cargarTrabajo(): void {
    this.cargando.set(true);

    // Obtener todos los trabajos y buscar el que coincida con el ID
    this.trabajosSubscription = this.trabajoService.obtenerTrabajos().subscribe({
      next: (trabajos: Trabajo[]) => {
        const trabajo = trabajos.find(t => t.id === this.trabajoId);
        
        if (trabajo) {
          this.formulario = {
            nombre: trabajo.nombre,
            direccion: trabajo.direccion || '',
            descripcion: trabajo.descripcion || ''
          };
          this.cargando.set(false);
        } else {
          alert('Trabajo no encontrado');
          this.router.navigate(['/admin/bolsa-trabajo-admin']);
        }
      },
      error: (error) => {
        console.error('Error al cargar trabajo:', error);
        alert('Error al cargar el trabajo');
        this.router.navigate(['/admin/bolsa-trabajo-admin']);
      }
    });
  }

  /**
   * Maneja el envío del formulario (actualizar)
   */
  onSubmit(): void {
    if (this.validarFormulario()) {
      this.enviando.set(true);

      const datosActualizados: Partial<Trabajo> = {
        nombre: this.formulario.nombre.trim(),
        direccion: this.formulario.direccion.trim(),
        descripcion: this.formulario.descripcion.trim()
      };

      console.log('Actualizando trabajo:', this.trabajoId, datosActualizados);

      // Actualizar en Firebase
      this.trabajoService.actualizarTrabajo(this.trabajoId, datosActualizados)
        .then(() => {
          console.log('Trabajo actualizado exitosamente');
          this.enviando.set(false);
          this.mostrarMensajeExito('actualizado');
        })
        .catch((error) => {
          console.error('Error al actualizar trabajo:', error);
          this.enviando.set(false);
          alert('Error al actualizar el trabajo. Por favor intenta de nuevo.');
        });
    }
  }

  /**
   * Elimina el trabajo
   */
  eliminarTrabajo(event: Event): void {
    event.preventDefault();

    const confirmar = confirm(
      `¿Estás seguro de que deseas eliminar "${this.formulario.nombre}"?\n\nEsta acción no se puede deshacer.`
    );
    
    if (confirmar) {
      this.enviando.set(true);

      console.log('Eliminando trabajo:', this.trabajoId);

      // Eliminar de Firebase
      this.trabajoService.eliminarTrabajo(this.trabajoId)
        .then(() => {
          console.log('Trabajo eliminado exitosamente');
          this.enviando.set(false);
          this.mostrarMensajeExito('eliminado');
        })
        .catch((error) => {
          console.error('Error al eliminar trabajo:', error);
          this.enviando.set(false);
          alert('Error al eliminar el trabajo. Por favor intenta de nuevo.');
        });
    }
  }

  /**
   * Muestra mensaje de éxito según la acción
   */
  private mostrarMensajeExito(accion: 'actualizado' | 'eliminado'): void {
    let titulo = '';
    let mensaje = '';
    
    switch(accion) {
      case 'actualizado':
        titulo = '¡Trabajo Actualizado!';
        mensaje = 'Los cambios se han guardado correctamente';
        break;
      case 'eliminado':
        titulo = '¡Trabajo Eliminado!';
        mensaje = 'El trabajo se ha eliminado correctamente';
        break;
    }

    this.modalExito.abrir({
      titulo: titulo,
      mensaje: mensaje,
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/bolsa-trabajo-admin'
    });
  }

  /**
   * Valida que los campos requeridos estén completos
   */
  private validarFormulario(): boolean {
    if (!this.formulario.nombre.trim()) {
      alert('Por favor ingresa el nombre del puesto');
      return false;
    }

    if (!this.formulario.direccion.trim()) {
      alert('Por favor ingresa la dirección del trabajo');
      return false;
    }

    if (!this.formulario.descripcion.trim()) {
      alert('Por favor ingresa la descripción del trabajo');
      return false;
    }

    return true;
  }
}