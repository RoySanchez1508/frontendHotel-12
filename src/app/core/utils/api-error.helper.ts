import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { ProblemaApi } from '../models/reserva.model';

export function getApiErrorMessage(error: HttpErrorResponse, fallback: string): string {
  const problem = error.error as ProblemaApi | null;
  const validationErrors = problem?.errores;
  switch (error.status) {
    case 400:
      return Array.isArray(validationErrors) && validationErrors.length
        ? validationErrors.join(' · ')
        : problem?.detail ?? 'Revisa los campos indicados.';
    case 401:
      return 'La sesión expiró. Inicia sesión nuevamente.';
    case 403:
      return 'No tienes permiso para realizar esta acción.';
    case 404:
      return problem?.detail ?? 'El recurso solicitado no existe.';
    case 409:
      return problem?.detail ?? 'La operación incumple una regla de negocio.';
    case 500:
      return 'Ocurrió un error inesperado. Intenta nuevamente.';
    case 503:
      return 'El servicio no está disponible. Intenta más tarde.';
    default:
      return problem?.detail ?? fallback;
  }
}

export function applyApiValidationErrors(form: FormGroup, error: HttpErrorResponse): void {
  if (error.status !== 400 || !Array.isArray(error.error?.errores)) return;
  for (const message of error.error.errores as string[]) {
    const separator = message.indexOf(':');
    if (separator < 1) continue;
    const field = message.slice(0, separator).trim();
    const control = form.get(field);
    if (!control) continue;
    control.setErrors({ ...control.errors, backend: message.slice(separator + 1).trim() });
  }
}
