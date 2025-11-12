import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-negocios-incluyentes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './negocios-incluyentes.html',
  styleUrls: ['./negocios-incluyentes.css']
})
export class NegociosIncluyentes implements OnInit {

  primerTexto = signal<string>(
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
  );

  segundoTexto = signal<string>(
    'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
  );

  tercerTexto = signal<string>(
    'Si te interesa agendar un curso para hacer tu negocio más incluyente, contáctanos.'
  );

  // Control de visibilidad de la tarjeta
  mostrarCuadro = true;
  ocultandoCuadro = false;

  ngOnInit(): void {
    // Mostrar tarjeta al cargar (por defecto true). si quisieras retrasar la animación:
    // setTimeout(() => this.mostrarCuadro = true, 200);
    this.mostrarCuadro = true;
  }

  cerrarCuadro(): void {
    // Reproducir animación de salida y luego ocultar
    this.ocultandoCuadro = true;

    // Duración debe coincidir con la transición CSS (0.48s)
    setTimeout(() => {
      this.mostrarCuadro = false;
      this.ocultandoCuadro = false;
    }, 480);
  }

  // Método para reabrir (si en el futuro añades un botón que lo muestre sin recargar)
  abrirCuadro(): void {
    this.mostrarCuadro = true;
    this.ocultandoCuadro = false;
  }

  toggleMenu(): void {
    // Aquí puedes alternar tu menú lateral, etc.
    const btn = document.querySelector('.menu-toggle');
    if (btn) {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', (!expanded).toString());
    }
  }
}
