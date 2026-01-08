// se-mis-ojos.component.ts
import { Component, signal, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-se-mis-ojos',
  imports: [CommonModule, RouterLink],
  templateUrl: './se-mis-ojos.html',
  styleUrl: './se-mis-ojos.css',
})
export class SeMisOjos implements OnInit {
  
  // Signal para el texto informativo
  textoInformativo = signal<string>(
    'Se mis ojos es un programa en el cual las personas con discapacidad pueden solicitar un acompañante para algún pendiente que tengan que hacer. También puedes registrarte como voluntario para acompañar a las personas con discapacidad en sus pendientes.\n\nUna vez que te registres como voluntario nosotros te contactaremos ya sea por el correo electrónico que registres o por tu número telefónico para darte indicaciones.'
  );

  // Signal para controlar el estado del menú
  menuOpen = signal<boolean>(false);

  // Input opcional para recibir el texto desde el componente padre
  @Input()
  set textoDescripcion(texto: string) {
    if (texto) {
      this.textoInformativo.set(texto);
    }
  }

  ngOnInit(): void {
    // Aquí podrías cargar la información desde un servicio
    // Por ejemplo:
    // this.seMisOjosService.getDescripcion().subscribe(descripcion => {
    //   this.textoInformativo.set(descripcion);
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
   * Actualiza el texto informativo
   * @param nuevoTexto El nuevo texto a mostrar
   */
  public actualizarTexto(nuevoTexto: string): void {
    this.textoInformativo.set(nuevoTexto);
  }
}