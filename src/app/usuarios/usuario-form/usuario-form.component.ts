import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsuarioResponse, UsuarioRequest, ROLES_CATALOGO } from '../../core/models/usuario.model';
import { applyApiValidationErrors, getApiErrorMessage } from '../../core/utils/api-error.helper';
import { UsuarioService } from '../usuario.service';

@Component({
  selector: 'app-usuario-form',
  standalone: false,
  templateUrl: './usuario-form.component.html',
  styleUrl: './usuario-form.component.scss'
})
export class UsuarioFormComponent implements OnInit {

  guardando = false;
  esEdicion = false;
  form: FormGroup;
  readonly rolesCatalogo = ROLES_CATALOGO;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<UsuarioFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: UsuarioResponse | null
  ) {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(20), Validators.pattern(/^[A-Za-z0-9._-]+$/)]],
      password: ['', [Validators.minLength(8), Validators.maxLength(64), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)]],
      roles: [[], [Validators.required]]
    });
  }

  ngOnInit(): void {
    const password = this.form.get('password');
    if (this.data) {
      this.esEdicion = true;
      this.form.patchValue({
        username: this.data.username,
        roles: this.data.roles
      });
    } else {
      password?.addValidators(Validators.required);
    }
    password?.updateValueAndValidity({ emitEvent: false });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando = true;
    const request: UsuarioRequest = this.form.getRawValue();
    request.username = request.username.trim();
    if (!request.password) delete request.password;

    const obs = this.esEdicion
      ? this.usuarioService.actualizar(this.data!.id, request)
      : this.usuarioService.registrar(request);

    obs.subscribe({
      next: () => {
        this.guardando = false;
        this.dialogRef.close(true);
        this.mostrarMensaje(`Usuario: ${request.username} ${this.esEdicion ? 'actualizado' : 'registrado'}`);
      },
      error: (error: HttpErrorResponse) => {
        this.guardando = false;
        applyApiValidationErrors(this.form, error);
        if (error.status !== 401 && error.status !== 403) {
          this.mostrarMensaje(getApiErrorMessage(error, 'No fue posible guardar el usuario.'));
        }
      }
    });
  }

  cancelar(): void {
    this.dialogRef.close(false);
  }

  private mostrarMensaje(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', { duration: 3000 });
  }
}
