import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit, OnDestroy {

  images: string[] = [
    'assets/si_se_puede_ac(1).jpg',
    'assets/si_se_puede_ac(2).jpg',
    'assets/si_se_puede_ac(3).jpg',
    'assets/si_se_puede_ac(4).jpg'
  ];

  currentImage: string = this.images[0];
  private index = 0;
  private intervalId: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.index = (this.index + 1) % this.images.length;
      this.currentImage = this.images[this.index];
      this.cdr.detectChanges();
    }, 7000); // cambia cada 7 segundos
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  onImageLoad(event: Event) {
    const img = event.target as HTMLImageElement;
    img.classList.add('loaded');
    // quitamos la clase justo antes del próximo cambio (después de 6 segundos)
    setTimeout(() => img.classList.remove('loaded'), 6000);
  }
}
