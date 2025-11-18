// agregar-medicamento.component.ts
import { Component, signal, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';

@Component({
  selector: 'app-editar-medicamento',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './editar-medicamentos-admin.html',
  styleUrl: './editar-medicamentos-admin.css',
})
export class EditarMedicamentosAdmin implements OnInit {
  
  @ViewChild('modalExito') modalExito!: MensajeExito;

  // Signal para controlar el estado del menú
  menuOpen = signal<boolean>(false);
  
  // Signal para controlar el estado de envío
  enviando = signal<boolean>(false);

  // Objeto del formulario
  formulario = {
    nombre: '',
    presentacion: '',
    cantidad: null as number | null
  };

  // ID del medicamento (si estamos editando uno existente)
  medicamentoId: string | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Aquí podrías cargar los datos del medicamento si estamos en modo edición
    // Por ejemplo, desde route params:
    // this.route.params.subscribe(params => {
    //   if (params['id']) {
    //     this.medicamentoId = params['id'];
    //     this.cargarMedicamento(params['id']);
    //   }
    // });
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
   * Maneja el envío del formulario (guardar)
   */
  onSubmit(): void {
    if (this.validarFormulario()) {
      this.enviando.set(true);

      console.log('Medicamento a guardar:', this.formulario);

      // Aquí harías la petición HTTP a tu backend
      // if (this.medicamentoId) {
      //   // Actualizar medicamento existente
      //   this.medicamentoService.actualizar(this.medicamentoId, this.formulario).subscribe({
      //     next: (response) => {
      //       console.log('Medicamento actualizado:', response);
      //       this.mostrarMensajeExito('actualizado');
      //     },
      //     error: (error) => {
      //       console.error('Error al actualizar:', error);
      //       this.enviando.set(false);
      //       alert('Error al guardar. Por favor intenta de nuevo.');
      //     }
      //   });
      // } else {
      //   // Crear nuevo medicamento
      //   this.medicamentoService.crear(this.formulario).subscribe({
      //     next: (response) => {
      //       console.log('Medicamento creado:', response);
      //       this.mostrarMensajeExito('creado');
      //     },
      //     error: (error) => {
      //       console.error('Error al crear:', error);
      //       this.enviando.set(false);
      //       alert('Error al guardar. Por favor intenta de nuevo.');
      //     }
      //   });
      // }

      // Simulación de respuesta del servidor
      setTimeout(() => {
        this.enviando.set(false);
        this.mostrarMensajeExito('guardado');
      }, 1500);
    }
  }

  /**
   * Elimina el medicamento
   */
  eliminarMedicamento(event: Event): void {
    event.preventDefault();

    const confirmar = confirm('¿Estás seguro de que deseas eliminar este medicamento?');
    
    if (confirmar) {
      this.enviando.set(true);

      console.log('Eliminando medicamento:', this.medicamentoId);

      // Aquí harías la petición HTTP para eliminar
      // this.medicamentoService.eliminar(this.medicamentoId).subscribe({
      //   next: (response) => {
      //     console.log('Medicamento eliminado:', response);
      //     this.mostrarMensajeExito('eliminado');
      //   },
      //   error: (error) => {
      //     console.error('Error al eliminar:', error);
      //     this.enviando.set(false);
      //     alert('Error al eliminar. Por favor intenta de nuevo.');
      //   }
      // });

      // Simulación de respuesta del servidor
      setTimeout(() => {
        this.enviando.set(false);
        this.mostrarMensajeExito('eliminado');
      }, 1500);
    }
  }

  /**
   * Muestra mensaje de éxito según la acción
   */
  private mostrarMensajeExito(accion: 'guardado' | 'creado' | 'actualizado' | 'eliminado'): void {
    let titulo = '';
    let mensaje = '';
    
    switch(accion) {
      case 'guardado':
      case 'actualizado':
        titulo = '¡Medicamento Actualizado!';
        mensaje = 'Los cambios se han guardado correctamente';
        break;
      case 'creado':
        titulo = '¡Medicamento Creado!';
        mensaje = 'El medicamento se ha agregado correctamente';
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
      rutaNavegacion: '/admin/medicamentos'
    });
    
    this.limpiarFormulario();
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

    if (!this.formulario.cantidad || this.formulario.cantidad < 0) {
      alert('Por favor ingresa una cantidad válida');
      return false;
    }

    return true;
  }

  /**
   * Carga los datos de un medicamento existente
   */
  private cargarMedicamento(id: string): void {
    // Aquí harías la petición HTTP para obtener el medicamento
    // this.medicamentoService.obtenerPorId(id).subscribe({
    //   next: (medicamento) => {
    //     this.formulario = {
    //       nombre: medicamento.nombre,
    //       presentacion: medicamento.presentacion,
    //       cantidad: medicamento.cantidad
    //     };
    //   },
    //   error: (error) => {
    //     console.error('Error al cargar medicamento:', error);
    //     alert('Error al cargar el medicamento');
    //   }
    // });

    // Simulación de datos
    this.formulario = {
      nombre: 'Paracetamol',
      presentacion: 'Tabletas 500mg',
      cantidad: 50
    };
  }

  /**
   * Limpia el formulario después del envío
   */
  private limpiarFormulario(): void {
    this.formulario = {
      nombre: '',
      presentacion: '',
      cantidad: null
    };
  }
}