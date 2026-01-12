import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private adminSubject = new BehaviorSubject<boolean>(false);
  admin$: Observable<boolean> = this.adminSubject.asObservable();

  constructor() {
    // Cargar estado inicial desde localStorage al iniciar
    this.loadAdminState();
  }

  private loadAdminState(): void {
    const saved = localStorage.getItem('admin');
    const isAdmin = saved ? JSON.parse(saved) : false;
    this.adminSubject.next(isAdmin);
  }

  setAdmin(value: boolean): void {
    this.adminSubject.next(value);
    localStorage.setItem('admin', JSON.stringify(value));
  }

  isAdmin(): boolean {
    return this.adminSubject.getValue();
  }

  cerrarSesion(): void {
    this.adminSubject.next(false);
    localStorage.removeItem('admin');
  }

  // Método para obtener el estado actual (opcional)
  getAdminState(): boolean {
    return this.isAdmin();
  }
}

