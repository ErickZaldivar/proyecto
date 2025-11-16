export default interface Medicamento {
  id?: string;          // se llena automático cuando Firestore genera el ID
  nombre: string;
  presentacion?: string;
  cantidad?: number;
}
