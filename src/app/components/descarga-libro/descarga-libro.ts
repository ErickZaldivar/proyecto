// descarga-libro.ts
import { Component, signal, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-descarga-libro',
  imports: [CommonModule],
  templateUrl: './descarga-libro.html',
  styleUrl: './descarga-libro.css',
})
export class DescargaLibro implements OnInit {
  // Signals para las URLs de descarga (Angular 20)
  // Puedes actualizar estas URLs dinámicamente según el libro seleccionado
  pdfUrl = signal<string>('/assets/libros/mi-libro.pdf');
  audioUrl = signal<string>('/assets/audiolibros/mi-audiolibro.mp3');

  // Alternativa 1: Usar @Input() si las URLs vienen del componente padre
  @Input() 
  set libroPdfUrl(url: string) {
    if (url) {
      this.pdfUrl.set(url);
    }
  }

  @Input() 
  set libroAudioUrl(url: string) {
    if (url) {
      this.audioUrl.set(url);
    }
  }

  // Alternativa 2: Recibir un objeto libro completo
  @Input()
  set libro(data: { pdfUrl?: string; audioUrl?: string }) {
    if (data?.pdfUrl) {
      this.pdfUrl.set(data.pdfUrl);
    }
    if (data?.audioUrl) {
      this.audioUrl.set(data.audioUrl);
    }
  }

  ngOnInit(): void {
    // Aquí podrías inicializar las URLs desde un servicio
    // Por ejemplo:
    // this.libroService.getLibroActual().subscribe(libro => {
    //   this.pdfUrl.set(libro.pdfUrl);
    //   this.audioUrl.set(libro.audioUrl);
    // });
    
    // O desde route params:
    // this.route.params.subscribe(params => {
    //   const libroId = params['id'];
    //   this.cargarUrlsLibro(libroId);
    // });
  }

  /**
   * Método auxiliar para cargar las URLs de un libro específico
   * @param libroId ID del libro a cargar
   */
  private cargarUrlsLibro(libroId: string): void {
    // Implementación de ejemplo
    // En producción esto vendría de un servicio HTTP
    const librosData: Record<string, { pdf: string; audio: string }> = {
      '1': {
        pdf: '/assets/libros/libro-1.pdf',
        audio: '/assets/audiolibros/libro-1.mp3'
      },
      '2': {
        pdf: '/assets/libros/libro-2.pdf',
        audio: '/assets/audiolibros/libro-2.mp3'
      }
    };

    const libro = librosData[libroId];
    if (libro) {
      this.pdfUrl.set(libro.pdf);
      this.audioUrl.set(libro.audio);
    }
  }

  /**
   * Método para actualizar las URLs manualmente si es necesario
   * @param pdfUrl URL del archivo PDF
   * @param audioUrl URL del archivo de audio
   */
  public actualizarUrls(pdfUrl: string, audioUrl: string): void {
    this.pdfUrl.set(pdfUrl);
    this.audioUrl.set(audioUrl);
  }
}
