import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificacionSearchCriteria, TIPO_GESTION_NOTIFICACION } from '../../models/notificacion-busqueda';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filtro-notificacion',
  imports: [
    CommonModule, 
    ReactiveFormsModule
  ],
  templateUrl: './filtro-notificacion.component.html',
  styleUrl: './filtro-notificacion.component.css'
})
export class FiltroNotificacionComponent {

  private fb = inject(FormBuilder);

  /**
   * Si es de tipo NOTIFICADAS, se muestran los campos de fecha:
   * - Fecha de notificación / acuse
   * - Fecha Máxima de Evaluación
   */
  @Input( {required: true} ) tipoGestionNotificacion: TIPO_GESTION_NOTIFICACION | null = null;

  public TIPO_GESTION_NOTIFICACION_NOTIFICADAS = TIPO_GESTION_NOTIFICACION.NOTIFICADAS;

  /** Emite los criterios cuando se hace clic en Buscar */
  @Output() search = new EventEmitter<NotificacionSearchCriteria>();


  readonly datePattern =
    // dd/mm/aaaa
    /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  form = this.fb.group({
    nombre: this.fb.control<string>('', { nonNullable: true }),
    curp: this.fb.control<string>('', { nonNullable: true }),
    dependencia: this.fb.control<string>('', { nonNullable: true }),
    puesto: this.fb.control<string>('', { nonNullable: true }),
    folioExpediente: this.fb.control<string>('', { nonNullable: true }),
    // fechas opcionales, pero con formato si se capturan
    fechaAcuse: this.fb.control<string>('', { nonNullable: true, validators: [] }),
    fechaMaximaEvaluacion: this.fb.control<string>('', { nonNullable: true, validators: [] }),
  });

  // Habilita validación de fecha solo si se muestran
  ngOnInit() {
    if (this.tipoGestionNotificacion === TIPO_GESTION_NOTIFICACION.NOTIFICADAS) {
      this.form.controls.fechaAcuse.addValidators(Validators.pattern(this.datePattern));
      this.form.controls.fechaMaximaEvaluacion.addValidators(Validators.pattern(this.datePattern));
    }
    this.onReset();
  }

  onSubmit() {
    // Si se muestran fechas, validamos su patrón.
    if (this.tipoGestionNotificacion === TIPO_GESTION_NOTIFICACION.NOTIFICADAS && this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const criteria: NotificacionSearchCriteria = {
      nombre: this.clean(raw.nombre),
      curp: this.clean(raw.curp)?.toUpperCase() || null,
      dependencia: this.clean(raw.dependencia),
      puesto: this.clean(raw.puesto),
      folioExpediente: this.clean(raw.folioExpediente),
      fechaAcuse: this.toIsoDateOrNull(raw.fechaAcuse),
      fechaMaximaEvaluacion: this.toIsoDateOrNull(raw.fechaMaximaEvaluacion),
    };

    this.search.emit(criteria);
  }

  onReset() {
    this.form.reset({
      nombre: '',
      curp: '',
      dependencia: '',
      puesto: '',
      folioExpediente: '',
      fechaAcuse: '',
      fechaMaximaEvaluacion: '',
    });
  }

  // Utilidades
  private clean(v?: string | null): string | null {
    const t = (v ?? '').trim();
    return t.length ? t : null;
  }

  /** Convierte dd/mm/aaaa -> yyyy-MM-dd; si vacío o inválido, null */
  private toIsoDateOrNull(v?: string | null): string | null {
    const s = (v ?? '').trim();
    if (!s) return null;
    const m = s.match(this.datePattern);
    if (!m) return null;
    const [dd, mm, yyyy] = [s.substring(0, 2), s.substring(3, 5), s.substring(6)];
    return `${yyyy}-${mm}-${dd}`;
  }

  // Atajos para template
  get f() { return this.form.controls; }


}
