export default interface Voluntuario {
  id?: string;          // se llena automático cuando Firestore genera el ID
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  edad?: number;
  email?: string;
  telefono?: number;
}
