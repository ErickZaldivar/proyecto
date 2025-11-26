import { Component, signal, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';

import { TrabajoService } from '../../../services/trabajo';
import Trabajo from '../../../interfaces/trabajos.interface';

@Component({
  selector: 'app-agregar-trabajo',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './agregar-bolsa-trabajo-admin.html',
  styleUrl: './agregar-bolsa-trabajo-admin.css',
})
export class AgregarBolsaTrabajoAdmin implements OnInit {

  @ViewChild('modalExito') modalExito!: MensajeExito;

  enviando = signal<boolean>(false);

  // Formulario
  formulario = {
    nombre: '',
    direccion: '',
    descripcion: ''
  };

  // Si existe, estamos editando un trabajo
  trabajoId: string | null = null;

  constructor(
    private router: Router,
    private trabajoService: TrabajoService
  ) {}

  ngOnInit(): void {
    // Aquí podría ir carga por ID si fuera edición futura
  }

  // Guardar en Firebase
  onSubmit(): void {
    if (!this.validarFormulario()) return;

    this.enviando.set(true);

    const trabajo: Trabajo = {
      nombre: this.formulario.nombre,
      direccion: this.formulario.direccion,
      descripcion: this.formulario.descripcion
    };

    // Crear trabajo
    if (!this.trabajoId) {
      this.trabajoService.crearTrabajo(trabajo)
        .then(() => {
          this.enviando.set(false);
          this.mostrarMensajeExito('creado');
        })
        .catch(error => {
          console.error('Error al guardar en Firebase:', error);
          this.enviando.set(false);
          alert('Ocurrió un error al guardar el trabajo');
        });

    } else {
      // Actualizar trabajo
      this.trabajoService.actualizarTrabajo(this.trabajoId, trabajo)
        .then(() => {
          this.enviando.set(false);
          this.mostrarMensajeExito('actualizado');
        })
        .catch(error => {
          console.error('Error al actualizar:', error);
          this.enviando.set(false);
          alert('Ocurrió un error al actualizar el trabajo');
        });
    }
  }

  private mostrarMensajeExito(
    accion: 'creado' | 'actualizado'
  ): void {
    let titulo = '';
    let mensaje = '';

    switch (accion) {
      case 'creado':
        titulo = '¡Trabajo agregado!';
        mensaje = 'El trabajo se registró correctamente en la bolsa de trabajo';
        break;
      case 'actualizado':
        titulo = '¡Trabajo actualizado!';
        mensaje = 'Los cambios del trabajo se guardaron correctamente';
        break;
    }

    this.modalExito.abrir({
      titulo,
      mensaje,
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/bolsa-trabajo-admin'
    });

    this.limpiarFormulario();
  }

  private validarFormulario(): boolean {
    if (!this.formulario.nombre.trim()) {
      alert('Por favor ingresa el nombre de la empresa');
      return false;
    }

    if (!this.formulario.direccion.trim()) {
      alert('Por favor ingresa la dirección de la empresa');
      return false;
    }

    if (!this.formulario.descripcion.trim()) {
      alert('Por favor ingresa la descripción del trabajo');
      return false;
    }

    return true;
  }

  private limpiarFormulario(): void {
    this.formulario = {
      nombre: '',
      direccion: '',
      descripcion: ''
    };
  }
}
