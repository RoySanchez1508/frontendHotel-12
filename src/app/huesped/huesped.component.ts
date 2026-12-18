import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Huesped } from '../core/models/huesped.model';
import { getApiErrorMessage } from '../core/utils/api-error.helper';
import { AuthService } from '../core/services/auth.service';
import { HuespedService } from './huesped.service';
import { HuespedFormComponent } from './huesped-form/huesped-form.component';

@Component({
  selector: 'app-huesped',
  standalone: false,
  templateUrl: './huesped.component.html',
  styleUrl: './huesped.component.scss'
})
export class HuespedComponent implements OnInit {

  huespedes: Huesped[] = [];
  cargando = true;
  error = false;
  errorMessage = '';
  readonly esAdmin: boolean;

  constructor(
    private huespedService: HuespedService,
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
    this.huespedService.listar().subscribe({
      next: (data) => {
        this.huespedes = data;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar huéspedes', error.status, error.message, error.error);
        this.errorMessage = getApiErrorMessage(error, 'No fue posible cargar los huéspedes.');
        this.error = true;
        this.cargando = false;
      }
    });
  }

  abrirFormulario(huesped?: Huesped): void {
    this.dialog.open(HuespedFormComponent, { width: '520px', data: huesped ?? null })
      .afterClosed().subscribe(guardado => { if (guardado) this.buscar(); });
  }

  eliminar(huesped: Huesped): void {
    if (!this.esAdmin || !confirm(`¿Eliminar al huésped "${huesped.nombre}"?`)) return;
    this.huespedService.eliminar(huesped.id).subscribe({
      next: () => { this.snackBar.open('Huésped eliminado.', 'Cerrar', { duration: 3000 }); this.buscar(); },
      error: error => this.snackBar.open(getApiErrorMessage(error, 'No fue posible eliminar el huésped.'), 'Cerrar', { duration: 4500 })
    });
  }

}
