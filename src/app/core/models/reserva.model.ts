export interface ReservasResponse {
  idReserva: number;
  idHuesped: number;
  idHabitacion: number;
  nombreHuesped: string;
  email: string;
  numeroHabitacion: number;
  tipoDeHabitacion: string;
  fechaEntrada: string;
  fechaSalida: string;
  numeroPersonas: number;
  precioNoche: number;
  precioTotal: number;
  estadoReserva: string;
  estadoRegistro: string;
}

export interface ReservasRequest {
  idHuesped: number;
  idHabitacion: number;
  fechaEntrada: string;
  fechaSalida: string;
  numeroPersonas: number;
}

export interface ProblemaApi {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  errores?: string[];
}
