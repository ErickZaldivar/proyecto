import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import Medicamento from '../interfaces/medicamentos.interface';  // ajusta si cambia tu ruta

@Injectable({
  providedIn: 'root',
})
export class MedicamentosService {

  private coleccion = 'medicamentos';

  constructor(private firestore: Firestore) {}

  // Obtener todos los medicamentos en tiempo real
  getMedicamentos() {
    const ref = collection(this.firestore, this.coleccion);
    return collectionData(ref, { idField: 'id' }) as any;
  }

  // Agregar un medicamento
  agregarMedicamento(data: Medicamento) {
    const ref = collection(this.firestore, this.coleccion);
    return addDoc(ref, data);
  }

  // Editar un medicamento
  actualizarMedicamento(id: string, data: Partial<Medicamento>) {
    const ref = doc(this.firestore, `${this.coleccion}/${id}`);
    return updateDoc(ref, data);
  }

  // Eliminar un medicamento
  eliminarMedicamento(id: string) {
    const ref = doc(this.firestore, `${this.coleccion}/${id}`);
    return deleteDoc(ref);
  }
}
