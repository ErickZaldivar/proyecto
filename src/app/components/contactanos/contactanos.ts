// contactanos.ts
import { Component, signal, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contactanos',
  imports: [CommonModule],
  templateUrl: './contactanos.html',
  styleUrl: './contactanos.css',
})
export class Contactanos implements OnInit {

  // Signals para la información de contacto
  facebookHandle = signal<string>('Si se puede A.C');
  instagramHandle = signal<string>('sise_puede');
  phoneNumber = signal<string>('+52 618 261 5204');
  email = signal<string>('sisepuede@gmail.com');

  // URLs completas de redes sociales
  facebookUrl = signal<string>('https://www.facebook.com/oscarzaldivarpollo');
  instagramUrl = signal<string>('https://www.instagram.com/oscarpoyozaldivar?igsh=MTFwaGtxa2tzamlobw==');

  // Nuevo: Signal para menú hamburguesa
  menuOpen = signal<boolean>(false);

  // Inputs opcionales para recibir datos del componente padre
  @Input()
  set contactInfo(data: {
    facebook?: string;
    instagram?: string;
    phone?: string;
    email?: string;
  }) {
    if (data.facebook) {
      this.facebookHandle.set(data.facebook);
      this.facebookUrl.set(`https://www.facebook.com/${data.facebook}`);
    }
    if (data.instagram) {
      this.instagramHandle.set(data.instagram);
      this.instagramUrl.set(`https://www.instagram.com/${data.instagram}`);
    }
    if (data.phone) {
      this.phoneNumber.set(data.phone);
    }
    if (data.email) {
      this.email.set(data.email);
    }
  }

  ngOnInit(): void {}

  phoneNumberFormatted(): string {
    const phone = this.phoneNumber();
    if (phone.length === 10) {
      return `${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
    }
    return phone;
  }

  toggleMenu(): void {
    this.menuOpen.update((value: boolean) => !value);

    const menuButton = document.querySelector('.menu-toggle');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', this.menuOpen().toString());
    }

    console.log('Menú toggled:', this.menuOpen());
  }

  public actualizarContacto(contactData: {
    facebook?: string;
    facebookUrl?: string;
    instagram?: string;
    instagramUrl?: string;
    phone?: string;
    email?: string;
  }): void {
    if (contactData.facebook) this.facebookHandle.set(contactData.facebook);
    if (contactData.facebookUrl) this.facebookUrl.set(contactData.facebookUrl);
    if (contactData.instagram) this.instagramHandle.set(contactData.instagram);
    if (contactData.instagramUrl) this.instagramUrl.set(contactData.instagramUrl);
    if (contactData.phone) this.phoneNumber.set(contactData.phone);
    if (contactData.email) this.email.set(contactData.email);
  }
}
