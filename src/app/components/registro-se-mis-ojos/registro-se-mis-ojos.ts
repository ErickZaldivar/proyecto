import { Component, signal, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MensajeExito } from '../mensaje-exito/mensaje-exito';
import { VoluntuarioService } from '../../services/voluntuario';

@Component({
  selector: 'app-registro-se-mis-ojos',
  standalone: true,
  imports: [CommonModule, FormsModule, MensajeExito],
  templateUrl: './registro-se-mis-ojos.html',
  styleUrls: ['./registro-se-mis-ojos.css'],
})
export class RegistroSeMisOjos implements OnInit {

  @ViewChild('modalExito') modalExito!: MensajeExito;

  enviando = signal(false);

  formulario = {
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    edad: '' as any,
    email: '',
    telefono: '',
  };

  constructor(
    private router: Router,
    private voluntuarioService: VoluntuarioService
  ) {}

  ngOnInit(): void {}

  async onSubmit(): Promise<void> {
    if (!this.validarFormulario()) return;

    this.enviando.set(true);

    try {
      await this.voluntuarioService.crearVoluntuario({
        nombre: this.formulario.nombre,
        apellidoPaterno: this.formulario.apellidoPaterno,
        apellidoMaterno: this.formulario.apellidoMaterno,
        edad: Number(this.formulario.edad),
        email: this.formulario.email,
        telefono: Number(this.formulario.telefono),
      });

      this.enviando.set(false);
      this.mostrarMensajeExito();

    } catch (e) {
      this.enviando.set(false);
      console.error('Error al registrar:', e);
      alert('Error al registrar. Por favor, intenta nuevamente.');
    }
  }

  private mostrarMensajeExito(): void {
    this.modalExito.abrir({
      titulo: 'Registro Exitoso',
      mensaje: 'Tu registro se ha completado correctamente',
      textoBoton: 'Aceptar',
      rutaNavegacion: '/se-mis-ojos'
    });

    this.limpiarFormulario();
  }

  private validarFormulario(): boolean {
    if (!this.formulario.nombre.trim()) return this.alerta('Ingresa tu nombre');
    if (!this.formulario.apellidoPaterno.trim()) return this.alerta('Ingresa tu apellido paterno');
    if (!this.formulario.apellidoMaterno.trim()) return this.alerta('Ingresa tu apellido materno');

    const edad = Number(this.formulario.edad);
    if (!edad || edad < 18 || edad > 100) return this.alerta('Edad no válida (18-100)');

    if (!this.validarEmail(this.formulario.email)) return this.alerta('Correo electrónico no válido');
    if (!this.validarTelefono(this.formulario.telefono)) return this.alerta('Teléfono de 10 dígitos');

    return true;
  }

  private validarEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  private validarTelefono(tel: string): boolean {
    return /^[0-9]{10}$/.test(tel);
  }

  private alerta(msg: string): false {
    alert(msg);
    return false;
  }

  private limpiarFormulario(): void {
    this.formulario = {
      nombre: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      edad: '',
      email: '',
      telefono: ''
    };
  }
}