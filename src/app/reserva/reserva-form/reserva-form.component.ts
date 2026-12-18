import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Habitacion } from '../../core/models/habitacion.model';
import { Huesped } from '../../core/models/huesped.model';
import { ReservasRequest, ReservasResponse } from '../../core/models/reserva.model';
import { applyApiValidationErrors, getApiErrorMessage } from '../../core/utils/api-error.helper';
import { HabitacionService } from '../../habitacion/habitacion.service';
import { HuespedService } from '../../huesped/huesped.service';
import { ReservaService } from '../reserva.service';

@Component({
  selector: 'app-reserva-form',
  standalone: false,
  templateUrl: './reserva-form.component.html',
  styleUrl: './reserva-form.component.scss'
})
export class ReservaFormComponent implements OnInit {
  readonly form: FormGroup;
  huespedes: Huesped[] = [];
  habitaciones: Habitacion[] = [];
  private habitacionesCargadas = false;
  esEdicion = false;
  guardando = false;

  private readonly validarReglasReserva: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const errores: ValidationErrors = {};
    const fechaEntrada = control.get('fechaEntrada')?.value as string | null;
    const fechaSalida = control.get('fechaSalida')?.value as string | null;

    if (fechaEntrada && fechaSalida && fechaEntrada >= fechaSalida) {
      errores['rangoFechas'] = true;
    }

    const idHabitacion = Number(control.get('idHabitacion')?.value);
    const numeroPersonas = Number(control.get('numeroPersonas')?.value);
    if (this.habitacionesCargadas && idHabitacion > 0 && numeroPersonas > 0) {
      const habitacion = this.habitaciones.find(item => item.id === idHabitacion);
      if (habitacion && numeroPersonas > habitacion.capacidadHabitacion) {
        errores['capacidadHabitacion'] = { capacidad: habitacion.capacidadHabitacion };
      }
    }

    return Object.keys(errores).length ? errores : null;
  };

  constructor(
    private fb: FormBuilder,
    private reservasService: ReservaService,
    private huespedesService: HuespedService,
    private habitacionesService: HabitacionService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<ReservaFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ReservasResponse | null
  ) {
    this.form = this.fb.group({
      idHuesped: [null, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
      idHabitacion: [null, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
      fechaEntrada: ['', Validators.required],
      fechaSalida: ['', Validators.required],
      numeroPersonas: [1, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]]
    }, { validators: this.validarReglasReserva });
  }

  ngOnInit(): void {
    this.huespedesService.listar().subscribe({
      next: data => this.huespedes = data,
      error: error => this.mostrarError(error)
    });
    this.habitacionesService.listar().subscribe({
      next: data => {
        this.habitaciones = data.filter(h => h.estadoHabitacion.toUpperCase() === 'DISPONIBLE' || h.id === this.data?.idHabitacion);
        this.habitacionesCargadas = true;
        this.form.updateValueAndValidity();
      },
      error: error => this.mostrarError(error)
    });
    if (!this.data) return;

    this.esEdicion = true;
    this.form.patchValue({
      idHuesped: this.data.idHuesped,
      idHabitacion: this.data.idHabitacion,
      fechaEntrada: this.data.fechaEntrada,
      fechaSalida: this.data.fechaSalida,
      numeroPersonas: this.data.numeroPersonas
    });
    this.form.controls['idHuesped'].disable();
    this.form.controls['idHabitacion'].disable();
    this.form.controls['numeroPersonas'].disable();
    if (this.data.estadoReserva.toUpperCase() === 'EN_CURSO') {
      this.form.controls['fechaEntrada'].disable();
    }
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.guardando = true;
    const request = this.form.getRawValue() as ReservasRequest;
    const operation = this.esEdicion
      ? this.reservasService.actualizar(this.data!.idReserva, request)
      : this.reservasService.registrar(request);
    operation.subscribe({
      next: () => {
        this.guardando = false;
        this.dialogRef.close(true);
        this.snackBar.open(`Reservación ${this.esEdicion ? 'actualizada' : 'registrada'}.`, 'Cerrar', { duration: 3000 });
      },
      error: error => {
        this.guardando = false;
        this.mostrarError(error);
      }
    });
  }

  cancelar(): void { this.dialogRef.close(false); }

  private mostrarError(error: import('@angular/common/http').HttpErrorResponse): void {
    applyApiValidationErrors(this.form, error);
    this.snackBar.open(getApiErrorMessage(error, 'No fue posible completar la operación.'), 'Cerrar', { duration: 4500 });
  }
}
