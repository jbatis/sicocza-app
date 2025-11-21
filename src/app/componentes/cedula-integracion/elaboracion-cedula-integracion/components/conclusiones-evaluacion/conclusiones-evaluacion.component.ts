import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConclusionesCedula, FaseConclusionKey, FASES_LABEL, ORDEN_FASES } from '../../../models/conclusiones.model';
import { ActivatedRoute } from '@angular/router';
import { IntegracionDetalleService } from '../../../service/integracion.detalle.service';

// Define el máximo de caracteres permitidos
const MAX = 5000;

@Component({
  selector: 'app-conclusiones-evaluacion',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule
  ],
  templateUrl: './conclusiones-evaluacion.component.html',
  styleUrls: ['./conclusiones-evaluacion.component.css']
})
export class ConclusionesEvaluacionComponent implements OnInit {
  
  private fb = inject(FormBuilder);
  private integracionDetalleService = inject(IntegracionDetalleService);

  @Input({ required: true }) set idSolicitudEvaluacion(value: number | null) {
    this._idSolicitudEvaluacion = value;
    if (!this.inicializado) {
      return;
    }
    if (value === null || value === undefined) {
      return;
    }
    this.cargar(this._idSolicitudEvaluacion);
  }

  private _idSolicitudEvaluacion: number | null = null;
  private inicializado = false;

  readonly fases = ORDEN_FASES;
  readonly labels = FASES_LABEL;
  readonly maxLen = MAX;

  readonly cargando = signal(true);
  readonly existente = signal(false);
  readOnly = true;

  form!: FormGroup;

  ngOnInit(): void {
    this.inicializado = true;
    if (this._idSolicitudEvaluacion !== null && this._idSolicitudEvaluacion !== undefined) {
      this.buildForm();
      this.cargar(this._idSolicitudEvaluacion);
    }
  }

  private buildForm(): void {
    const controls: Record<string, any> = {};
    for (const fase of this.fases) {
      controls[fase] = [
        '',
        [Validators.required, Validators.maxLength(this.maxLen)],
      ];
    }
    this.form = this.fb.group(controls);
  }

  private cargar(idSolicitudEvaluacion: number | null | undefined): void {
    this.cargando.set(true);
    this.integracionDetalleService.getResumenConclusionesEvaluacion(idSolicitudEvaluacion).
    subscribe({
      next: (resp) => {
        if (resp.length === 0) {
          this.existente.set(false);
          this.form.reset();
          return;
        }
        const conclusiones: ConclusionesCedula = resp.reduce((acc, curr) => {
          const key = curr.prueba as FaseConclusionKey;
          if (this.fases.includes(key)) {
            acc[key] = curr.conclusiones ?? '';
          }
          return acc;
        }, {} as any);
        this.existente.set(true);
        this.form.patchValue(conclusiones);
      },
      error: () => {
        this.existente.set(false);
        this.form.reset();
      },
      complete: () => this.cargando.set(false),
    });
  }

  remaining(fase: FaseConclusionKey): number {
    const val = (this.form.get(fase)?.value as string) ?? '';
    return this.maxLen - val.length;
  }

  isInvalid(fase: FaseConclusionKey): boolean {
    const c = this.form.get(fase);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  labelError(fase: FaseConclusionKey): string | null {
    const c = this.form.get(fase);
    if (!c || !c.errors) return null;
    if (c.errors['required']) return 'Este campo es obligatorio.';
    if (c.errors['maxlength']) return `Máximo ${this.maxLen} caracteres.`;
    return 'Campo inválido.';
  }

}