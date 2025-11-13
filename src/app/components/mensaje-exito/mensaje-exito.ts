import { Component, signal, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mensaje-exito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mensaje-exito.html',
  styleUrl: './mensaje-exito.css',
})
export class MensajeExito {

  mostrar = signal<boolean>(false);

  titulo = signal<string>('¡Éxito!');
  mensaje = signal<string>('La operación se completó correctamente');
  textoBoton = signal<string>('Aceptar');

  private rutaNavegacion: string | null = null;

  @Output() cerrado = new EventEmitter<void>();

  constructor(private router: Router) {}

  abrir(config?: {
    titulo?: string;
    mensaje?: string;
    textoBoton?: string;
    rutaNavegacion?: string;
  }): void {

    if (config?.titulo) this.titulo.set(config.titulo);
    if (config?.mensaje) this.mensaje.set(config.mensaje);
    if (config?.textoBoton) this.textoBoton.set(config.textoBoton);
    if (config?.rutaNavegacion) this.rutaNavegacion = config.rutaNavegacion;

    this.mostrar.set(true);
    document.body.style.overflow = 'hidden';
  }

  cerrar(): void {
    this.mostrar.set(false);
    document.body.style.overflow = '';

    this.cerrado.emit();

    if (this.rutaNavegacion) {
      this.router.navigate([this.rutaNavegacion]);
      this.rutaNavegacion = null;
    }

    this.resetearValores();
  }

  aceptar(): void {
    this.cerrar();
  }

  cerrarModal(): void {
    this.cerrar();
  }

  private resetearValores(): void {
    setTimeout(() => {
      this.titulo.set('¡Éxito!');
      this.mensaje.set('La operación se completó correctamente');
      this.textoBoton.set('Aceptar');
    }, 300);
  }

  @Input()
  set visible(value: boolean) {
    if (value) {
      this.mostrar.set(true);
      document.body.style.overflow = 'hidden';
    } else {
      this.cerrar();
    }
  }

  @Input()
  set tituloModal(value: string) {
    if (value) this.titulo.set(value);
  }

  @Input()
  set mensajeModal(value: string) {
    if (value) this.mensaje.set(value);
  }

  @Input()
  set textoBotonModal(value: string) {
    if (value) this.textoBoton.set(value);
  }
}
