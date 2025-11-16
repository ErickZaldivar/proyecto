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

import Convenio from '../interfaces/convenio.interface';

@Injectable({
  providedIn: 'root',
})
export class ConvenioService {

  private coleccion = 'convenios';

  constructor(private firestore: Firestore) {}

  // Crear convenio
  crearConvenio(data: Convenio): Promise<any> {
    const coleccionRef = collection(this.firestore, this.coleccion);
    return addDoc(coleccionRef, data);
  }

  // Obtener todos los convenios
  obtenerConvenios(): Observable<Convenio[]> {
    const coleccionRef = collection(this.firestore, this.coleccion);
    return collectionData(coleccionRef, { idField: 'id' }) as Observable<Convenio[]>;
  }

  // Actualizar convenio por ID
  actualizarConvenio(id: string, data: Partial<Convenio>): Promise<void> {
    const docRef = doc(this.firestore, `${this.coleccion}/${id}`);
    return updateDoc(docRef, data);
  }

  // Eliminar convenio
  eliminarConvenio(id: string): Promise<void> {
    const docRef = doc(this.firestore, `${this.coleccion}/${id}`);
    return deleteDoc(docRef);
  }
}

