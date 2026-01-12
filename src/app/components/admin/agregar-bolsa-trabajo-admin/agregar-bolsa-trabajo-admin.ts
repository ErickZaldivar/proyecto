// agregar-bolsa-trabajo-admin.component.ts
import { Component, signal, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';

import { TrabajoService } from '../../../services/trabajo';
import Trabajo from '../../../interfaces/trabajos.interface';

@Component({
  selector: 'app-agregar-bolsa-trabajo-admin',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './agregar-bolsa-trabajo-admin.html',
  styleUrl: './agregar-bolsa-trabajo-admin.css',
})
export class AgregarBolsaTrabajoAdmin implements OnInit {
  
  @ViewChild('modalExito') modalExito!: MensajeExito;

  // Estado de envío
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
    // Si estuvieras editando, aquí podrías cargar el trabajo por ID.
  }

  // *** MÉTODO PRINCIPAL PARA GUARDAR EN FIREBASE ***
  onSubmit(): void {
    if (!this.validarFormulario()) return;

    this.enviando.set(true);

    const trabajo: Trabajo = {
      nombre: this.formulario.nombre,
      direccion: this.formulario.direccion,
      descripcion: this.formulario.descripcion
    };

    // Crear trabajo nuevo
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
      // Actualizar trabajo existente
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
    accion: 'creado' | 'actualizado' | 'eliminado'
  ): void {
    let titulo = '';
    let mensaje = '';

    switch (accion) {
      case 'creado':
        titulo = '¡Trabajo Creado!';
        mensaje = 'El trabajo se agregó correctamente';
        break;
      case 'actualizado':
        titulo = '¡Trabajo Actualizado!';
        mensaje = 'El trabajo se actualizó correctamente';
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

  private limpiarFormulario(): void {
    this.formulario = {
      nombre: '',
      direccion: '',
      descripcion: ''
    };
  }
}