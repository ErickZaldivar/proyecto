import { Component, signal, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';

import { MedicamentosService } from '../../../services/medicamentos';
import Medicamento from '../../../interfaces/medicamentos.interface';

@Component({
  selector: 'app-agregar-medicamento',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './agregar-medicamentos-admin.html',
  styleUrl: './agregar-medicamentos-admin.css',
})
export class AgregarMedicamentosAdmin implements OnInit {
  
  @ViewChild('modalExito') modalExito!: MensajeExito;

  // Estado del menú
  menuOpen = signal<boolean>(false);
  
  // Estado de envío
  enviando = signal<boolean>(false);

  // Formulario
  formulario = {
    nombre: '',
    presentacion: '',
    cantidad: null as number | null
  };

  // Si existe, estamos editando un medicamento
  medicamentoId: string | null = null;

  constructor(
    private router: Router,
    private medicamentosService: MedicamentosService
  ) {}

  ngOnInit(): void {
    // Si estuvieras editando, aquí podrías cargar el medicamento por ID.
  }

  toggleMenu(): void {
    this.menuOpen.update(v => !v);

    const menuButton = document.querySelector('.menu-toggle');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', this.menuOpen().toString());
    }
  }

  // *** MÉTODO PRINCIPAL PARA GUARDAR EN FIREBASE ***
  onSubmit(): void {
    if (!this.validarFormulario()) return;

    this.enviando.set(true);

    const medicamento: Medicamento = {
      nombre: this.formulario.nombre,
      presentacion: this.formulario.presentacion,
      cantidad: this.formulario.cantidad ?? 0
    };

    // Crear medicamento nuevo
    if (!this.medicamentoId) {
      this.medicamentosService.agregarMedicamento(medicamento)
        .then(() => {
          this.enviando.set(false);
          this.mostrarMensajeExito('creado');
        })
        .catch(error => {
          console.error('Error al guardar en Firebase:', error);
          this.enviando.set(false);
          alert('Ocurrió un error al guardar el medicamento');
        });

    } else {
      // Actualizar medicamento existente
      this.medicamentosService.actualizarMedicamento(this.medicamentoId, medicamento)
        .then(() => {
          this.enviando.set(false);
          this.mostrarMensajeExito('actualizado');
        })
        .catch(error => {
          console.error('Error al actualizar:', error);
          this.enviando.set(false);
          alert('Ocurrió un error al actualizar el medicamento');
        });
    }
  }

  eliminarMedicamento(event: Event): void {
    event.preventDefault();

    if (!this.medicamentoId) return;

    const confirmar = confirm('¿Deseas eliminar este medicamento?');

    if (confirmar) {
      this.enviando.set(true);

      this.medicamentosService.eliminarMedicamento(this.medicamentoId)
        .then(() => {
          this.enviando.set(false);
          this.mostrarMensajeExito('eliminado');
        })
        .catch(error => {
          console.error('Error al eliminar:', error);
          this.enviando.set(false);
          alert('Error al eliminar el medicamento');
        });
    }
  }

  private mostrarMensajeExito(
    accion: 'creado' | 'actualizado' | 'eliminado'
  ): void {
    let titulo = '';
    let mensaje = '';

    switch (accion) {
      case 'creado':
        titulo = '¡Medicamento Creado!';
        mensaje = 'El medicamento se agregó correctamente';
        break;
      case 'actualizado':
        titulo = '¡Medicamento Actualizado!';
        mensaje = 'Los cambios se han guardado correctamente';
        break;
      case 'eliminado':
        titulo = '¡Medicamento Eliminado!';
        mensaje = 'El medicamento se eliminó correctamente';
        break;
    }

    this.modalExito.abrir({
      titulo,
      mensaje,
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/medicamentos-admin'
    });

    this.limpiarFormulario();
  }

  private validarFormulario(): boolean {
    if (!this.formulario.nombre.trim()) {
      alert('Por favor ingresa el nombre del medicamento');
      return false;
    }

    if (!this.formulario.presentacion.trim()) {
      alert('Por favor ingresa la presentación');
      return false;
    }

    if (this.formulario.cantidad === null || this.formulario.cantidad < 0) {
      alert('Ingresa una cantidad válida');
      return false;
    }

    return true;
  }

  private limpiarFormulario(): void {
    this.formulario = {
      nombre: '',
      presentacion: '',
      cantidad: null
    };
  }
}
