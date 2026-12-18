import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../core/services/auth.service';
import { getApiErrorMessage } from '../core/utils/api-error.helper';
import { ReservasResponse } from '../core/models/reserva.model';
import { ReservaService } from './reserva.service';
import { ReservaFormComponent } from './reserva-form/reserva-form.component';

@Component({
  selector: 'app-reserva',
  standalone: false,
  templateUrl: './reserva.component.html',
  styleUrl: './reserva.component.scss'
})
export class ReservaComponent implements OnInit {

  reservas: ReservasResponse[] = [];
  cargando = true;
  error = false;
  errorMessage = '';
  esAdmin = false;

  constructor(
    private reservaService: ReservaService,
    authService: AuthService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.esAdmin = authService.isAdmin();
  }

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    this.cargando = true;
    this.error = false;
    this.reservaService.listar().subscribe({
      next: (data) => {
        this.reservas = data;
        this.cargando = false;
      },
      error: (error: HttpErrorResponse) => {
        console.error('Error al cargar reservaciones', error.status, error.message, error.error);
        this.errorMessage = getApiErrorMessage(error, 'No fue posible cargar las reservaciones.');
        this.error = true;
        this.cargando = false;
      }
    });
  }

  abrirFormulario(reserva?: ReservasResponse): void {
    this.dialog.open(ReservaFormComponent, { width: '520px', data: reserva ?? null })
      .afterClosed().subscribe(guardado => { if (guardado) this.buscar(); });
  }

  eliminar(reserva: ReservasResponse): void {
    if (!this.esAdmin || !['FINALIZADA', 'CANCELADA'].includes(reserva.estadoReserva.toUpperCase())) return;
    if (!confirm(`¿Eliminar la reservación ${reserva.idReserva}?`)) return;
    this.reservaService.eliminar(reserva.idReserva).subscribe({
      next: () => { this.snackBar.open('Reservación eliminada.', 'Cerrar', { duration: 3000 }); this.buscar(); },
      error: error => this.snackBar.open(getApiErrorMessage(error, 'No fue posible eliminar la reservación.'), 'Cerrar', { duration: 4500 })
    });
  }

  cambiarEstado(reserva: ReservasResponse, idEstado: number): void {
    const estado = reserva.estadoReserva.toUpperCase();
    const permitido = (estado === 'CONFIRMADA' && [2, 4].includes(idEstado)) || (estado === 'EN_CURSO' && idEstado === 3);
    if (!permitido) return;
    this.reservaService.cambiarEstado(reserva.idReserva, idEstado).subscribe({
      next: () => { this.snackBar.open('Estado de la reservación actualizado.', 'Cerrar', { duration: 3000 }); this.buscar(); },
      error: error => this.snackBar.open(getApiErrorMessage(error, 'No fue posible cambiar el estado.'), 'Cerrar', { duration: 4500 })
    });
  }

}
