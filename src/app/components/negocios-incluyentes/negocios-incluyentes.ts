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
    '¿Te gustaría que tu empresa fuera incluyente? En Si Se Puede estamos convencidos de que la inclusión verdadera se alcanza cuando todas las personas y sectores de la sociedad avanzamos en la misma dirección.'
  );

  segundoTexto = signal<string>(
    'Te acompañamos en ese camino. Ofrecemos capacitaciones personalizadas para todo tipo de empresas, ayudándote a convertir tu negocio en un espacio accesible, respetuoso y digno para las personas con discapacidad. Con pequeños ajustes y una adecuada orientación, podrás abrir tus puertas a un mercado que muchas veces ha sido olvidado, fortaleciendo así tu compromiso social y ampliando tus oportunidades.'
  );

  cuartotexto = signal<String>(
    'Nuestras capacitaciones también están enfocadas en la inclusión laboral. Te orientamos para que puedas ofrecer vacantes accesibles y preparar a tu equipo para una interacción adecuada, fomentando un entorno laboral diverso y empático. Además, brindamos acompañamiento continuo para la adaptación del entorno y el desarrollo de habilidades que fortalezcan la independencia de las personas con discapacidad.'
  );

  quintotexto = signal<String>(
    'Si tú también estás decidido a fomentar la inclusión, ¡escríbenos y logremos juntos un cambio real!'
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
