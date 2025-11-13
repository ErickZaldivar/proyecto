import { Component, signal, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MensajeExito } from '../mensaje-exito/mensaje-exito';

@Component({
  selector: 'app-registro-se-mis-ojos',
  standalone: true,
  imports: [CommonModule, FormsModule, MensajeExito],
  templateUrl: './registro-se-mis-ojos.html',
  styleUrls: ['./registro-se-mis-ojos.css'],
})
export class RegistroSeMisOjos implements OnInit {
  
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  @ViewChild('modalExito') modalExito!: MensajeExito;

  enviando = signal(false);
  nombreArchivo = signal('');

  formulario = {
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    edad: '' as any,
    email: '',
    telefono: '',
    foto: null as File | null
  };

  constructor(private router: Router) {}

  ngOnInit(): void {}

  subirFoto(): void {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.formulario.foto = file;
      this.nombreArchivo.set(file.name);
    }
  }

  onSubmit(): void {
    if (!this.validarFormulario()) return;

    this.enviando.set(true);

    setTimeout(() => {
      this.enviando.set(false);
      this.mostrarMensajeExito();
    }, 1500);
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

    if (!this.validarEmail(this.formulario.email)) return this.alerta('Correo no válido');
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
      telefono: '',
      foto: null
    };
    this.nombreArchivo.set('');
  }
}
