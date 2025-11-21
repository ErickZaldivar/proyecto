// editar-medicamentos-admin.component.ts
import { Component, signal, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';
import { ConvenioService } from '../../../services/convenio';
import Convenio from '../../../interfaces/convenio.interface';

@Component({
  selector: 'app-editar-medicamento',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './editar-convenios-admin.html',
  styleUrl: './editar-convenios-admin.css',
})
export class EditarConveniosAdmin implements OnInit, OnDestroy {
  
  @ViewChild('modalExito') modalExito!: MensajeExito;

  // Signal para controlar el estado de envío
  enviando = signal<boolean>(false);

  // Signal para el estado de carga
  cargando = signal<boolean>(true);

  // Objeto del formulario
  formulario = {
    nombre: '',
    direccion: '',
    descripcion:''
  };

  // ID del medicamento que se está editando
  convenioId: string = '';

  // Suscripciones
  private conveniosSubscription?: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private convenioService: ConvenioService
  ) {}

  ngOnInit(): void {
    // Obtener el ID del medicamento desde la URL
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.convenioId = params['id'];
        this.cargarConvenio();
      } else {
        alert('No se proporcionó un ID de convenio');
        this.router.navigate(['/admin/convenios-admin']);
      }
    });
  }

  ngOnDestroy(): void {
    // Limpiar suscripciones
    if (this.conveniosSubscription) {
      this.conveniosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los datos del medicamento desde Firebase
   */
  private cargarConvenio(): void {
    this.cargando.set(true);

    // Obtener todos los medicamentos y buscar el que coincida con el ID
    this.conveniosSubscription = this.convenioService.obtenerConvenios().subscribe({
      next: (convenios: Convenio[]) => {
        const convenio = convenios.find(m => m.id === this.convenioId);
        
        if (convenio) {
          this.formulario = {
            nombre: convenio.nombre,
            direccion: convenio.direccion || '',
            descripcion: convenio.descripcion || ''
          };
          this.cargando.set(false);
        } else {
          alert('Convenio no encontrado');
          this.router.navigate(['/admin/convenios-admin']);
        }
      },
    });
  }

  /**
   * Maneja el envío del formulario (actualizar)
   */
  onSubmit(): void {
    if (this.validarFormulario()) {
      this.enviando.set(true);

      const datosActualizados: Partial<Convenio> = {
        nombre: this.formulario.nombre.trim(),
        direccion: this.formulario.direccion.trim(),
        descripcion: this.formulario.descripcion.trim()
      };

      console.log('Actualizando convenio:', this.convenioId, datosActualizados);

      // Actualizar en Firebase
      this.convenioService.actualizarConvenio(this.convenioId, datosActualizados)
        .then(() => {
          console.log('Convenio actualizado exitosamente');
          this.enviando.set(false);
          this.mostrarMensajeExito('actualizado');
        })
        .catch((error) => {
          console.error('Error al actualizar convenio:', error);
          this.enviando.set(false);
          alert('Error al actualizar el convenio. Por favor intenta de nuevo.');
        });
    }
  }

  /**
   * Elimina el medicamento
   */
  eliminarConvenio(event: Event): void {
    event.preventDefault();

    const confirmar = confirm(
      `¿Estás seguro de que deseas eliminar "${this.formulario.nombre}"?\n\nEsta acción no se puede deshacer.`
    );
    
    if (confirmar) {
      this.enviando.set(true);

      console.log('Eliminando convenio:', this.convenioId);

      // Eliminar de Firebase
      this.convenioService.eliminarConvenio(this.convenioId)
        .then(() => {
          console.log('Convenio eliminado exitosamente');
          this.enviando.set(false);
          this.mostrarMensajeExito('eliminado');
        })
        .catch((error) => {
          console.error('Error al eliminar convenio:', error);
          this.enviando.set(false);
          alert('Error al eliminar el convenio. Por favor intenta de nuevo.');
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
        titulo = 'Convenio Actualizado!';
        mensaje = 'Los cambios se han guardado correctamente';
        break;
      case 'eliminado':
        titulo = '¡Convenio Eliminado!';
        mensaje = 'El convenio se ha eliminado correctamente';
        break;
    }

    this.modalExito.abrir({
      titulo: titulo,
      mensaje: mensaje,
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/convenios-admin'
    });
  }

  /**
   * Valida que los campos requeridos estén completos
   */
  private validarFormulario(): boolean {
    if (!this.formulario.nombre.trim()) {
      alert('Por favor ingresa el nombre de la empresa');
      return false;
    }

    if (!this.formulario.direccion.trim()) {
      alert('Por favor ingresa la direccion del medicamento');
      return false;
    }

    if (this.formulario.descripcion.trim()) {
      alert('Por favor ingresa la descripcion del convenio');
      return false;
    }

    return true;
  }
}
