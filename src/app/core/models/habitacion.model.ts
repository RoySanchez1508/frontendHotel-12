export interface Habitacion {
  id: number;
  numeroHabitacion: number;
  tipoDeHabitacion: string;
  precioHabitacion: number;
  capacidadHabitacion: number;
  estadoHabitacion: string;
  estadoRegistro: string;
}

export interface HabitacionRequest {
  numeroHabitacion: number;
  tipoDeHabitacion: string;
  precioHabitacion: number;
  capacidadHabitacion: number;
}

export const ESTADOS_HABITACION = [
  { id: 1, nombre: 'DISPONIBLE' },
  { id: 2, nombre: 'OCUPADA' },
  { id: 3, nombre: 'LIMPIEZA' },
  { id: 4, nombre: 'MANTENIMIENTO' }
] as const;
