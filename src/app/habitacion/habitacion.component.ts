import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Habitacion } from '../core/models/habitacion.model';
import { AuthService } from '../core/services/auth.service';
import { getApiErrorMessage } from '../core/utils/api-error.helper';
import { HabitacionService } from './habitacion.service';
import { HabitacionFormComponent } from './habitacion-form/habitacion-form.component';

@Component({
  selector: 'app-habitacion',
  standalone: false,
  templateUrl: './habitacion.component.html',
  styleUrl: './habitacion.component.scss'
})
export class HabitacionComponent implements OnInit {

  habitaciones: Habitacion[] = [];
  cargando = true;
  error = false;
  errorMessage = '';
  readonly esAdmin: boolean;

  constructor(
    private habitacionService: HabitacionService,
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
    this.habitacionService.listar().subscribe({
      next: (data) => {
        this.habitaciones = data;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar habitaciones', error.status, error.message, error.error);
        this.errorMessage = getApiErrorMessage(error, 'No fue posible cargar las habitaciones.');
        this.error = true;
        this.cargando = false;
      }
    });
  }

  abrirFormulario(habitacion?: Habitacion): void {
    this.dialog.open(HabitacionFormComponent, { width: '480px', data: habitacion ?? null })
      .afterClosed().subscribe(guardado => { if (guardado) this.buscar(); });
  }

  eliminar(habitacion: Habitacion): void {
    if (!this.esAdmin || !confirm(`¿Eliminar la habitación ${habitacion.numeroHabitacion}?`)) return;
    this.habitacionService.eliminar(habitacion.id).subscribe({
      next: () => { this.snackBar.open('Habitación eliminada.', 'Cerrar', { duration: 3000 }); this.buscar(); },
      error: error => this.snackBar.open(getApiErrorMessage(error, 'No fue posible eliminar la habitación.'), 'Cerrar', { duration: 4500 })
    });
  }

  liberarDespuesDeLimpieza(habitacion: Habitacion): void {
    if (!this.esAdmin || habitacion.estadoHabitacion.toUpperCase() !== 'LIMPIEZA') return;
    this.cambiarEstado(habitacion, 1);
  }

  cambiarEstado(habitacion: Habitacion, idEstado: number): void {
    if (!this.esAdmin || habitacion.estadoHabitacion.toUpperCase() === 'OCUPADA') return;
    this.habitacionService.cambiarEstado(habitacion.id, idEstado).subscribe({
      next: () => { this.snackBar.open('Habitación disponible.', 'Cerrar', { duration: 3000 }); this.buscar(); },
      error: error => this.snackBar.open(getApiErrorMessage(error, 'No fue posible cambiar el estado.'), 'Cerrar', { duration: 4500 })
    });
  }

}
