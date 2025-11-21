import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home-admin.html',
  styleUrls: ['./home-admin.css']
})
export class HomeAdmin implements OnInit, OnDestroy {

  // Imágenes para el carrusel del admin (puedes usar diferentes imágenes)
  images: string[] = [
    'assets/admin/admin-dashboard(1).jpg',
    'assets/admin/admin-dashboard(2).jpg',
    'assets/admin/admin-dashboard(3).jpg',
    'assets/admin/admin-dashboard(4).jpg'
  ];

  // O si quieres usar las mismas imágenes que el home normal:
  // images: string[] = [
  //   'assets/si_se_puede_ac(1).jpg',
  //   'assets/si_se_puede_ac(2).jpg',
  //   'assets/si_se_puede_ac(3).jpg',
  //   'assets/si_se_puede_ac(4).jpg'
  // ];

  currentImage: string = this.images[0];
  private index = 0;
  private intervalId: any;

  // Estadísticas del admin (opcional - puedes añadir datos dinámicos)
  estadisticas = {
    totalUsuarios: 0,
    voluntariosActivos: 0,
    negociosAfiliados: 0,
    solicitudesPendientes: 0
  };

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // Iniciar carrusel de imágenes
    this.intervalId = setInterval(() => {
      this.index = (this.index + 1) % this.images.length;
      this.currentImage = this.images[this.index];
      this.cdr.detectChanges();
    }, 7000); // cambia cada 7 segundos

    // Cargar estadísticas (ejemplo)
    this.cargarEstadisticas();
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

  /**
   * Carga las estadísticas del dashboard
   * En producción, esto vendría de un servicio HTTP
   */
  private cargarEstadisticas(): void {
    // Simulación de datos - en producción harías una petición HTTP
    // this.adminService.getEstadisticas().subscribe(data => {
    //   this.estadisticas = data;
    // });

    // Datos de ejemplo
    this.estadisticas = {
      totalUsuarios: 156,
      voluntariosActivos: 42,
      negociosAfiliados: 23,
      solicitudesPendientes: 8
    };
  }

  /**
   * Métodos auxiliares para navegación rápida (opcional)
   */
  irAUsuarios(): void {
    // this.router.navigate(['/admin/usuarios']);
  }

  irAVoluntarios(): void {
    // this.router.navigate(['/admin/voluntarios']);
  }

  irANegocios(): void {
    // this.router.navigate(['/admin/negocios']);
  }
}