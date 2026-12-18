import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Huesped, HuespedRequest } from '../core/models/huesped.model';

@Injectable({ providedIn: 'root' })
export class HuespedService {
  private readonly baseUrl = `${environment.apiUrl}/api/huespedes/`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Huesped[]> {
    return this.http.get<Huesped[]>(this.baseUrl);
  }

  obtener(id: number): Observable<Huesped> {
    return this.http.get<Huesped>(`${this.baseUrl}${id}`);
  }

  registrar(request: HuespedRequest): Observable<Huesped> {
    return this.http.post<Huesped>(this.baseUrl, request);
  }

  actualizar(id: number, request: HuespedRequest): Observable<Huesped> {
    return this.http.put<Huesped>(`${this.baseUrl}${id}`, request);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${id}`);
  }
}
