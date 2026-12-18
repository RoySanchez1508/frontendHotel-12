import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Habitacion, HabitacionRequest } from '../core/models/habitacion.model';

@Injectable({ providedIn: 'root' })
export class HabitacionService {
  private readonly baseUrl = `${environment.apiUrl}/api/habitaciones`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Habitacion[]> {
    return this.http.get<Habitacion[]>(this.baseUrl);
  }

  obtener(id: number): Observable<Habitacion> {
    return this.http.get<Habitacion>(`${this.baseUrl}/${id}`);
  }

  registrar(request: HabitacionRequest): Observable<Habitacion> {
    return this.http.post<Habitacion>(this.baseUrl, request);
  }

  actualizar(id: number, request: HabitacionRequest): Observable<Habitacion> {
    return this.http.put<Habitacion>(`${this.baseUrl}/${id}`, request);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  cambiarEstado(id: number, idEstado: number): Observable<Habitacion> {
    return this.http.patch<Habitacion>(`${this.baseUrl}/${id}/estado/${idEstado}`, null);
  }
}
