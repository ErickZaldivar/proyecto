export default interface Covenio {
  id?: string;          // se llena automático cuando Firestore genera el ID
  nombre: string;
  direccion: string;
  descripcion: string;
}
