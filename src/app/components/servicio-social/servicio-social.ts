// servicio-social.component.ts
import { Component, signal, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-servicio-social',
  imports: [CommonModule, RouterLink],
  templateUrl: './servicio-social.html',
  styleUrl: './servicio-social.css',
})
export class ServicioSocial implements OnInit {
  
  // Signal para el texto de información
  informacionTexto = signal<string>(
    'Eres estudiante de nivel medio o superior, y te gustaría realizar tu servicio social y prácticas profesionales en una institución que fomente la inclusión y eliminación de barreras sociales para las personas con discapacidad, escríbenos o contáctanos, tenemos flexibilidad de horarios'
  );

  // Signal para controlar el estado del menú
  menuOpen = signal<boolean>(false);

  // Input opcional para recibir el texto desde el componente padre
  @Input()
  set textoInformacion(texto: string) {
    if (texto) {
      this.informacionTexto.set(texto);
    }
  }

  ngOnInit(): void {
    // Aquí podrías cargar la información desde un servicio
    // Por ejemplo:
    // this.servicioSocialService.getInformacion().subscribe(info => {
    //   this.informacionTexto.set(info.descripcion);
    // });
  }

  /**
   * Toggle del menú hamburguesa
   */
  toggleMenu(): void {
    this.menuOpen.update(value => !value);
    
    // Actualizar aria-expanded en el botón
    const menuButton = document.querySelector('.menu-toggle');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', this.menuOpen().toString());
    }

    // Aquí podrías emitir un evento para abrir un menú lateral
    console.log('Menú toggled:', this.menuOpen());
  }

  /**
   * Actualiza el texto de información
   * @param nuevoTexto El nuevo texto a mostrar
   */
  public actualizarInformacion(nuevoTexto: string): void {
    this.informacionTexto.set(nuevoTexto);
  }
}