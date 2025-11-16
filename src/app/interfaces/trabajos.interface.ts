export default interface Trabajo {
  id?: string;          // se llena automático cuando Firestore genera el ID
  nombre: string;
  direccion: string;
  descripcion: string;
}
