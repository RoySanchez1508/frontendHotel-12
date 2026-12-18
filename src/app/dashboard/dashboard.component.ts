import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../core/services/auth.service';
import { UsuarioService } from '../usuarios/usuario.service';
import { environment } from '../../environments/environment';
import { getApiErrorMessage } from '../core/utils/api-error.helper';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  totalReservacionesRegistradas: number | null = null;
  cargandoReservaciones = true;
  errorReservaciones = '';
  totalHabitacionesRegistradas: number | null = null;
  cargandoHabitaciones = true;
  errorHabitaciones = '';
  totalHuespedes: number | null = null;
  cargandoHuespedes = true;
  errorHuespedes = '';

  totalUsuarios = 0;
  cargando = true;
  errorUsuarios = '';
  isAdmin = false;

  constructor(
    private http: HttpClient,
    private usuarioService: UsuarioService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.listarReservacionesRegistradas();
    this.listarHabitacionesRegistradas();
    this.listarHuespedes();

    this.isAdmin = this.authService.isAdmin();
    if(this.isAdmin) {
      this.listarUsuarios();
    }
  }

  listarReservacionesRegistradas(): void {
    this.http.get<unknown[]>(`${environment.apiUrl}/api/reservas/`).subscribe({
      next: (data) => {
        this.totalReservacionesRegistradas = data.length;
        this.cargandoReservaciones = false;
      },
      error: (error) => {
        this.cargandoReservaciones = false;
        this.errorReservaciones = this.mensajeErrorVisible(error, 'No fue posible cargar las reservaciones.');
      }
    });
  }

  listarHabitacionesRegistradas(): void {
    this.http.get<unknown[]>(`${environment.apiUrl}/api/habitaciones`).subscribe({
      next: (data) => {
        this.totalHabitacionesRegistradas = data.length;
        this.cargandoHabitaciones = false;
      },
      error: (error) => {
        this.cargandoHabitaciones = false;
        this.errorHabitaciones = this.mensajeErrorVisible(error, 'No fue posible cargar las habitaciones.');
      }
    });
  }

  listarHuespedes(): void {
    this.http.get<unknown[]>(`${environment.apiUrl}/api/huespedes/`).subscribe({
      next: (data) => {
        this.totalHuespedes = data.length;
        this.cargandoHuespedes = false;
      },
      error: (error) => {
        this.cargandoHuespedes = false;
        this.errorHuespedes = this.mensajeErrorVisible(error, 'No fue posible cargar los huéspedes.');
      }
    });
  }

  listarUsuarios(): void {
    this.usuarioService.listar().subscribe({
      next: (data) => {
        this.totalUsuarios = data.length;
        this.cargando = false;
      },
      error: (error) => {
        this.cargando = false;
        this.errorUsuarios = this.mensajeErrorVisible(error, 'No fue posible cargar los usuarios.');
      }
    });
  }

  private mensajeErrorVisible(error: { status: number; error?: unknown }, fallback: string): string {
    // El interceptor ya limpia la sesión en 401 y muestra el permiso denegado en 403.
    if (error.status === 401 || error.status === 403) return '';
    return getApiErrorMessage(error as import('@angular/common/http').HttpErrorResponse, fallback);
  }
}
