import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  if (!value) {
    return { required: true }; // no puede estar vacío
  }

  if (value.length < 8) {
    return { minLength: true }; // mínimo 8 caracteres
  }

  if (!/[A-Z]/.test(value)) {
    return { uppercase: true }; // al menos una mayúscula
  }

  if (!/[a-z]/.test(value)) {
    return { lowercase: true }; // al menos una minúscula
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
    return { specialChar: true }; // al menos un carácter especial
  }

  if (/\d{2,}/.test(value)) {
    return { consecutiveNumbers: true }; // no permitir dos números consecutivos
  }

  return null; // válido ✅
}
