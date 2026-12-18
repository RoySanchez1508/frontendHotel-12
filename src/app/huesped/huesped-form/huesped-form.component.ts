import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Huesped, HuespedRequest } from '../../core/models/huesped.model';
import { applyApiValidationErrors, getApiErrorMessage } from '../../core/utils/api-error.helper';
import { HuespedService } from '../huesped.service';

function longitudTextoNormalizado(minimo: number, maximo: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = typeof control.value === 'string' ? control.value.trim() : '';
    if (!valor) return { required: true };
    if (valor.length < minimo) return { minlength: { requiredLength: minimo, actualLength: valor.length } };
    if (valor.length > maximo) return { maxlength: { requiredLength: maximo, actualLength: valor.length } };
    return null;
  };
}

function emailNormalizado(control: AbstractControl): ValidationErrors | null {
  const email = typeof control.value === 'string' ? control.value.trim() : '';
  if (!email) return { required: true };
  if (email.length > 100) return { maxlength: { requiredLength: 100, actualLength: email.length } };
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? null : { email: true };
}

@Component({
  selector: 'app-huesped-form',
  standalone: false,
  templateUrl: './huesped-form.component.html',
  styleUrl: './huesped-form.component.scss'
})
export class HuespedFormComponent implements OnInit {
  readonly tiposDocumento = ['INE', 'LICENCIA', 'PASAPORTE'];
  readonly form: FormGroup;
  esEdicion = false;
  guardando = false;

  constructor(
    private fb: FormBuilder,
    private huespedService: HuespedService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<HuespedFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Huesped | null
  ) {
    this.form = this.fb.group({
      nombre: ['', longitudTextoNormalizado(2, 50)],
      apellidoPaterno: ['', longitudTextoNormalizado(2, 50)],
      apellidoMaterno: ['', longitudTextoNormalizado(2, 50)],
      email: ['', emailNormalizado],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      tipoDeDocumento: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(20)]],
      numeroDeDocumento: ['', longitudTextoNormalizado(8, 20)],
      nacionalidad: ['', longitudTextoNormalizado(1, 50)]
    });
  }

  ngOnInit(): void {
    if (!this.data) return;
    this.esEdicion = true;
    this.form.patchValue({
      nombre: this.data.nombre,
      apellidoPaterno: this.data.apellidoPaterno,
      apellidoMaterno: this.data.apellidoMaterno,
      email: this.data.email,
      telefono: this.data.telefono,
      tipoDeDocumento: this.data.tipoDeDocumento,
      numeroDeDocumento: this.data.numeroDeDocumento,
      nacionalidad: this.data.nacionalidad
    });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.guardando = true;
    const request = this.form.getRawValue() as HuespedRequest;
    request.nombre = request.nombre.trim();
    request.apellidoPaterno = request.apellidoPaterno.trim();
    request.apellidoMaterno = request.apellidoMaterno.trim();
    request.email = request.email.trim().toLowerCase();
    request.telefono = request.telefono.trim();
    request.tipoDeDocumento = request.tipoDeDocumento.trim();
    request.numeroDeDocumento = request.numeroDeDocumento.trim();
    request.nacionalidad = request.nacionalidad.trim();
    const operation = this.esEdicion
      ? this.huespedService.actualizar(this.data!.id, request)
      : this.huespedService.registrar(request);

    operation.subscribe({
      next: () => {
        this.guardando = false;
        this.dialogRef.close(true);
        this.snackBar.open(`Huésped ${this.esEdicion ? 'actualizado' : 'registrado'} correctamente.`, 'Cerrar', { duration: 3000 });
      },
      error: error => {
        this.guardando = false;
        applyApiValidationErrors(this.form, error);
        this.snackBar.open(getApiErrorMessage(error, 'No fue posible guardar el huésped.'), 'Cerrar', { duration: 4500 });
      }
    });
  }

  cancelar(): void { this.dialogRef.close(false); }
}
