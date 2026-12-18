import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Habitacion, HabitacionRequest } from '../../core/models/habitacion.model';
import { applyApiValidationErrors, getApiErrorMessage } from '../../core/utils/api-error.helper';
import { HabitacionService } from '../habitacion.service';

@Component({
  selector: 'app-habitacion-form',
  standalone: false,
  templateUrl: './habitacion-form.component.html',
  styleUrl: './habitacion-form.component.scss'
})
export class HabitacionFormComponent implements OnInit {
  readonly form: FormGroup;
  readonly tiposHabitacion = ['SENCILLA', 'DOBLE', 'SUITE'] as const;
  esEdicion = false;
  guardando = false;

  constructor(
    private fb: FormBuilder,
    private habitacionesService: HabitacionService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<HabitacionFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Habitacion | null
  ) {
    this.form = this.fb.group({
      numeroHabitacion: [1, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
      tipoDeHabitacion: ['', Validators.required],
      precioHabitacion: [1, [Validators.required, Validators.min(0.01), Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      capacidadHabitacion: [1, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]]
    });
  }

  ngOnInit(): void {
    if (!this.data) return;
    this.esEdicion = true;
    this.form.patchValue({
      numeroHabitacion: this.data.numeroHabitacion,
      tipoDeHabitacion: this.data.tipoDeHabitacion,
      precioHabitacion: this.data.precioHabitacion,
      capacidadHabitacion: this.data.capacidadHabitacion
    });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.guardando = true;
    const request = this.form.getRawValue() as HabitacionRequest;
    const operacion = this.esEdicion
      ? this.habitacionesService.actualizar(this.data!.id, request)
      : this.habitacionesService.registrar(request);
    operacion.subscribe({
      next: () => {
        this.guardando = false;
        this.dialogRef.close(true);
        this.snackBar.open(`Habitación ${this.esEdicion ? 'actualizada' : 'registrada'} correctamente.`, 'Cerrar', { duration: 3000 });
      },
      error: error => {
        this.guardando = false;
        applyApiValidationErrors(this.form, error);
        this.snackBar.open(getApiErrorMessage(error, 'No fue posible guardar la habitación.'), 'Cerrar', { duration: 4500 });
      }
    });
  }

  cancelar(): void { this.dialogRef.close(false); }
}
