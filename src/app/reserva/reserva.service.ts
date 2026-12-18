import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ReservasRequest, ReservasResponse } from '../core/models/reserva.model';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  private readonly baseUrl = `${environment.apiUrl}/api/reservas`;

  constructor(private http: HttpClient) {}

  listar(): Observable<ReservasResponse[]> {
    return this.http.get<ReservasResponse[]>(`${this.baseUrl}/`);
  }

  obtener(id: number): Observable<ReservasResponse> {
    return this.http.get<ReservasResponse>(`${this.baseUrl}/${id}`);
  }

  registrar(request: ReservasRequest): Observable<ReservasResponse> {
    return this.http.post<ReservasResponse>(`${this.baseUrl}/`, request);
  }

  actualizar(id: number, request: ReservasRequest): Observable<ReservasResponse> {
    return this.http.put<ReservasResponse>(`${this.baseUrl}/${id}`, request);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  cambiarEstado(idReserva: number, idEstado: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${idReserva}/estado/${idEstado}`, null);
  }

  historico(): Observable<unknown> {
    return this.http.get<unknown>(`${this.baseUrl}/reportes/historico`);
  }

  listarPorEstado(): Observable<unknown> {
    return this.http.get<unknown>(`${this.baseUrl}/reportes/por-estado`);
  }
}
