// editar-medicamentos-admin.component.ts
import { Component, signal, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';
import { MedicamentosService } from '../../../services/medicamentos';
import Medicamento from '../../../interfaces/medicamentos.interface';

@Component({
  selector: 'app-editar-medicamento',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './editar-medicamentos-admin.html',
  styleUrl: './editar-medicamentos-admin.css',
})
export class EditarMedicamentosAdmin implements OnInit, OnDestroy {
  
  @ViewChild('modalExito') modalExito!: MensajeExito;

  // Signal para controlar el estado del menú
  menuOpen = signal<boolean>(false);
  
  // Signal para controlar el estado de envío
  enviando = signal<boolean>(false);

  // Signal para el estado de carga
  cargando = signal<boolean>(true);

  // Objeto del formulario
  formulario = {
    nombre: '',
    presentacion: '',
    cantidad: null as number | null
  };

  // ID del medicamento que se está editando
  medicamentoId: string = '';

  // Suscripciones
  private medicamentosSubscription?: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private medicamentosService: MedicamentosService
  ) {}

  ngOnInit(): void {
    // Obtener el ID del medicamento desde la URL
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.medicamentoId = params['id'];
        this.cargarMedicamento();
      } else {
        alert('No se proporcionó un ID de medicamento');
        this.router.navigate(['/admin/medicamentos-admin']);
      }
    });
  }

  ngOnDestroy(): void {
    // Limpiar suscripciones
    if (this.medicamentosSubscription) {
      this.medicamentosSubscription.unsubscribe();
    }
  }

  /**
   * Carga los datos del medicamento desde Firebase
   */
  private cargarMedicamento(): void {
    this.cargando.set(true);

    // Obtener todos los medicamentos y buscar el que coincida con el ID
    this.medicamentosSubscription = this.medicamentosService.getMedicamentos().subscribe({
      next: (medicamentos: Medicamento[]) => {
        const medicamento = medicamentos.find(m => m.id === this.medicamentoId);
        
        if (medicamento) {
          this.formulario = {
            nombre: medicamento.nombre,
            presentacion: medicamento.presentacion || '',
            cantidad: medicamento.cantidad || 0
          };
          this.cargando.set(false);
        } else {
          alert('Medicamento no encontrado');
          this.router.navigate(['/admin/medicamentos-admin']);
        }
      },
    });
  }

  /**
   * Toggle del menú hamburguesa
   */
  toggleMenu(): void {
    this.menuOpen.update(value => !value);
    
    const menuButton = document.querySelector('.menu-toggle');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', this.menuOpen().toString());
    }

    console.log('Menú toggled:', this.menuOpen());
  }

  /**
   * Maneja el envío del formulario (actualizar)
   */
  onSubmit(): void {
    if (this.validarFormulario()) {
      this.enviando.set(true);

      const datosActualizados: Partial<Medicamento> = {
        nombre: this.formulario.nombre.trim(),
        presentacion: this.formulario.presentacion.trim(),
        cantidad: this.formulario.cantidad || 0
      };

      console.log('Actualizando medicamento:', this.medicamentoId, datosActualizados);

      // Actualizar en Firebase
      this.medicamentosService.actualizarMedicamento(this.medicamentoId, datosActualizados)
        .then(() => {
          console.log('Medicamento actualizado exitosamente');
          this.enviando.set(false);
          this.mostrarMensajeExito('actualizado');
        })
        .catch((error) => {
          console.error('Error al actualizar medicamento:', error);
          this.enviando.set(false);
          alert('Error al actualizar el medicamento. Por favor intenta de nuevo.');
        });
    }
  }

  /**
   * Elimina el medicamento
   */
  eliminarMedicamento(event: Event): void {
    event.preventDefault();

    const confirmar = confirm(
      `¿Estás seguro de que deseas eliminar "${this.formulario.nombre}"?\n\nEsta acción no se puede deshacer.`
    );
    
    if (confirmar) {
      this.enviando.set(true);

      console.log('Eliminando medicamento:', this.medicamentoId);

      // Eliminar de Firebase
      this.medicamentosService.eliminarMedicamento(this.medicamentoId)
        .then(() => {
          console.log('Medicamento eliminado exitosamente');
          this.enviando.set(false);
          this.mostrarMensajeExito('eliminado');
        })
        .catch((error) => {
          console.error('Error al eliminar medicamento:', error);
          this.enviando.set(false);
          alert('Error al eliminar el medicamento. Por favor intenta de nuevo.');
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
        titulo = '¡Medicamento Actualizado!';
        mensaje = 'Los cambios se han guardado correctamente';
        break;
      case 'eliminado':
        titulo = '¡Medicamento Eliminado!';
        mensaje = 'El medicamento se ha eliminado correctamente';
        break;
    }

    this.modalExito.abrir({
      titulo: titulo,
      mensaje: mensaje,
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/medicamentos-admin'
    });
  }

  /**
   * Valida que los campos requeridos estén completos
   */
  private validarFormulario(): boolean {
    if (!this.formulario.nombre.trim()) {
      alert('Por favor ingresa el nombre del medicamento');
      return false;
    }

    if (!this.formulario.presentacion.trim()) {
      alert('Por favor ingresa la presentación del medicamento');
      return false;
    }

    if (this.formulario.cantidad === null || this.formulario.cantidad < 0) {
      alert('Por favor ingresa una cantidad válida (0 o mayor)');
      return false;
    }

    return true;
  }
}