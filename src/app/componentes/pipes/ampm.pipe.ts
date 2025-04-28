import { Pipe, PipeTransform } from '@angular/core';

/**
 * Convierte "14:05"  →  "02:05 PM"
 *           "09:30:15" → "09:30:15 AM"
 *
 * Se usa sobre cadenas.  Si el valor es null/undefined, devuelve ''.
 */
@Pipe({ name: 'ampm', standalone: true })   // standalone ≥ Angular 14
export class AmPmPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) { return ''; }

    // separe HH[:mm][:ss]
    const parts = value.split(':').map(Number);
    if (parts.some(isNaN)) { return value; }           // formato no reconocido

    const [h24, m = 0, s] = parts;                    // segundos opcionales
    const suffix = h24 >= 12 ? 'PM' : 'AM';
    const h12 = (h24 % 12) || 12;                     // 0 ó 12 -> 12

    const mm = m.toString().padStart(2, '0');
    const ss = s !== undefined ? ':' + s.toString().padStart(2, '0') : '';

    return `${h12.toString().padStart(2, '0')}:${mm} ${suffix}`;
  }
}
