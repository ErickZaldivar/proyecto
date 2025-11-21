import { Component, signal, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MensajeExito } from '../../mensaje-exito/mensaje-exito';

import { ConvenioService } from '../../../services/convenio';
import Convenio from '../../../interfaces/convenio.interface';

@Component({
  selector: 'app-agregar-convenio',
  imports: [CommonModule, RouterLink, FormsModule, MensajeExito],
  templateUrl: './agregar-convenios-admin.html',
  styleUrl: './agregar-convenios-admin.css',
})
export class AgregarConveniosAdmin implements OnInit {
  
  @ViewChild('modalExito') modalExito!: MensajeExito;

  // Estado de envío
  enviando = signal<boolean>(false);

  // Formulario
  formulario = {
    nombre: '',
    direccion: '',
    descripcion: ''
  };

  // Si existe, estamos editando un medicamento
  convenioId: string | null = null;

  constructor(
    private router: Router,
    private convenioService: ConvenioService
  ) {}

  ngOnInit(): void {
    // Si estuvieras editando, aquí podrías cargar el medicamento por ID.
  }

  // *** MÉTODO PRINCIPAL PARA GUARDAR EN FIREBASE ***
  onSubmit(): void {
    if (!this.validarFormulario()) return;

    this.enviando.set(true);

    const convenio: Convenio = {
      nombre: this.formulario.nombre,
      direccion: this.formulario.direccion,
      descripcion: this.formulario.descripcion ?? 0
    };

    // Crear medicamento nuevo
    if (!this.convenioId) {
      this.convenioService.crearConvenio(convenio)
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
      this.convenioService.actualizarConvenio(this.convenioId, convenio)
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

  private mostrarMensajeExito(
    accion: 'creado' | 'actualizado' | 'eliminado'
  ): void {
    let titulo = '';
    let mensaje = '';

    switch (accion) {
      case 'creado':
        titulo = '¡Convenio Creado!';
        mensaje = 'El convenio se agregó correctamente';
        break;
    }

    this.modalExito.abrir({
      titulo,
      mensaje,
      textoBoton: 'Aceptar',
      rutaNavegacion: '/admin/convenios-admin'
    });

    this.limpiarFormulario();
  }

  private validarFormulario(): boolean {
    if (!this.formulario.nombre.trim()) {
      alert('Por favor ingresa el nombre de la empresa');
      return false;
    }

    if (!this.formulario.direccion.trim()) {
      alert('Por favor ingresa la direccion de la empresa');
      return false;
    }

    if (!this.formulario.descripcion.trim()) {
      alert('Por favor ingresa la descripcion del convenio');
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
