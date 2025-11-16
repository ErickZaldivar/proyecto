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

import Voluntuario from '../interfaces/voluntuario.interface';

@Injectable({
  providedIn: 'root',
})
export class VoluntuarioService {

  private coleccion = 'voluntuarios';

  constructor(private firestore: Firestore) {}

  // Crear voluntuario
  crearVoluntuario(data: Omit<Voluntuario, 'id'>): Promise<any> {
    const coleccionRef = collection(this.firestore, this.coleccion);
    // Removemos el id si viene en el objeto, ya que Firestore lo genera automáticamente
    const { id, ...voluntuarioData } = data as any;
    return addDoc(coleccionRef, voluntuarioData);
  }

  // Obtener todos los voluntuarios
  obtenerVoluntuarios(): Observable<Voluntuario[]> {
    const coleccionRef = collection(this.firestore, this.coleccion);
    return collectionData(coleccionRef, { idField: 'id' }) as Observable<Voluntuario[]>;
  }

  // Actualizar un voluntuario por ID
  actualizarVoluntuario(id: string, data: Partial<Omit<Voluntuario, 'id'>>): Promise<void> {
    const docRef = doc(this.firestore, `${this.coleccion}/${id}`);
    return updateDoc(docRef, data);
  }

  // Eliminar voluntuario
  eliminarVoluntuario(id: string): Promise<void> {
    const docRef = doc(this.firestore, `${this.coleccion}/${id}`);
    return deleteDoc(docRef);
  }
}