export interface Huesped {
  id: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  email: string;
  telefono: string;
  tipoDeDocumento: string;
  numeroDeDocumento: string;
  nacionalidad: string;
  estadoRegistro: string;
}

export interface HuespedRequest {
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  email: string;
  telefono: string;
  tipoDeDocumento: string;
  numeroDeDocumento: string;
  nacionalidad: string;
}
