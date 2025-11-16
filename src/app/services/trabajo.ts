import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  collectionData,
  doc,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

import Trabajo from '../interfaces/trabajos.interface';

@Injectable({
  providedIn: 'root',
})
export class TrabajoService {

  private coleccion = 'trabajos';

  constructor(private firestore: Firestore) {}

  // Crear un trabajo
  crearTrabajo(data: Trabajo): Promise<any> {
    const coleccionRef = collection(this.firestore, this.coleccion);
    return addDoc(coleccionRef, data);
  }

  // Obtener todos los trabajos
  obtenerTrabajos(): Observable<Trabajo[]> {
    const coleccionRef = collection(this.firestore, this.coleccion);
    return collectionData(coleccionRef, { idField: 'id' }) as Observable<Trabajo[]>;
  }

  // Actualizar un trabajo
  actualizarTrabajo(id: string, data: Partial<Trabajo>): Promise<void> {
    const docRef = doc(this.firestore, `${this.coleccion}/${id}`);
    return updateDoc(docRef, data);
  }

  // Eliminar un trabajo
  eliminarTrabajo(id: string): Promise<void> {
    const docRef = doc(this.firestore, `${this.coleccion}/${id}`);
    return deleteDoc(docRef);
  }
}
