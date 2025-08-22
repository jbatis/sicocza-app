import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { distinctUntilChanged, map, Subject, takeUntil, tap } from 'rxjs';
import { CorreccionCreateRequest, CorreccionResponse } from '../../models/correcciones.models';
import { FaseEvaluacionEnum } from '../../../../../commons/enums/fase-evaluacion.enum';
import { CorreccionesService } from '../../services/correcciones.service';
import { CommonModule } from '@angular/common';
import { PruebaPsicologicaService } from '../../services/prueba-psicologica.service';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { PruebaState, PruebaStore } from '../../services/prueba-store.service';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';

@Component({
  selector: 'app-correcciones-prueba',
  imports: [    
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './correcciones-prueba.component.html',
  styleUrl: './correcciones-prueba.component.css'
})
export class CorreccionesPruebaComponent implements OnInit, OnDestroy {
  
  private readonly pruebaPsicologicaService = inject (PruebaPsicologicaService);
  
  public idPrueba: number | null = null;
  public tipoPrueba: FaseEvaluacionEnum | null = null;

  // Servicios
  private fb = inject(FormBuilder);
  private toastService = inject(NotificacionService);
  private correccionesService = inject(CorreccionesService);
  private pruebaStore = inject(PruebaStore);

  private destroy$ = new Subject<void>();

  // Propiedades del componente
  correccionForm!: FormGroup;
  correcciones: CorreccionResponse[] = [];
  cargando = false;
  guardando = false;
  error: string | null = null;

  constructor() {
    toObservable(this.pruebaStore.pruebaState)
      .pipe(
        takeUntilDestroyed(),
        map(s => (s && s.id != null && s.prueba ? s as PruebaState : null)),
        distinctUntilChanged(), // evita recargar con el mismo id
        tap(prueba => {
          if (prueba == null) {
            this.idPrueba = null;
            this.tipoPrueba = null;
            return;
          }
          this.idPrueba = prueba.id;
          this.tipoPrueba = prueba.prueba;
          this.cargarCorrecciones(); // tu método actual
        })
      )
      .subscribe();
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.pruebaStore.clear();
  }

  /**
   * Inicializa el formulario reactivo
   */
  private initializeForm(): void {
    this.correccionForm = this.fb.group({
      detalle: ['', [
        Validators.required, 
        Validators.maxLength(2000),
        Validators.minLength(10) // Mínimo 10 caracteres para una corrección válida
      ]]
    });
  }

  /**
   * Carga las correcciones existentes desde el backend
   */
  cargarCorrecciones(): void {
    if (!this.tipoPrueba || !this.idPrueba) {
      console.warn('Tipo de prueba o ID de prueba no proporcionados');
      this.error = 'Faltan parámetros requeridos para cargar las correcciones';
      return;
    }

    this.cargando = true;
    this.error = null;

    this.correccionesService.listarPorPrueba(this.tipoPrueba, this.idPrueba)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (correcciones) => {
          this.correcciones = correcciones || [];
          this.cargando = false;
          console.log(`Se cargaron ${this.correcciones.length} correcciones`);
        },
        error: (error) => {
          console.error('Error al cargar correcciones:', error);
          this.error = 'No se pudieron cargar las correcciones. Intente nuevamente.';
          this.cargando = false;
        }
      });
  }

  /**
   * Guarda una nueva corrección
   */
  guardarCorreccion(): void {
    if (this.correccionForm.invalid) {
      this.correccionForm.markAllAsTouched();
      return;
    }

    const detalle = this.correccionForm.get('detalle')?.value?.trim();
    if (!detalle) {
      return;
    }

    if (this.tipoPrueba === undefined) {
      this.error = 'El tipo de prueba es requerido para guardar la corrección.';
      this.guardando = false;
      return;
    }

    const payload: CorreccionCreateRequest = {
      detalle: detalle,
      tipoPrueba: this.tipoPrueba,
      idPrueba: this.idPrueba
    };

    this.guardando = true;
    this.error = null;
    this.correccionesService.crear(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (nuevaCorreccion) => {
          // Agregar la nueva corrección al inicio de la lista
          this.correcciones.unshift(nuevaCorreccion);
          // Limpiar el formulario
          this.limpiarFormulario();
          this.guardando = false;
          console.log('Corrección guardada exitosamente:', nuevaCorreccion);
          this.toastService.show('Corrección guardada exitosamente', 'success');
          // Aquí podrías agregar un toast de éxito si tienes servicio de notificaciones
        },
        error: (error) => {
          console.error('Error al guardar corrección:', error);
          this.error = 'No se pudo guardar la corrección. Intente nuevamente.';
          this.guardando = false;
        }
      });
  }

  /**
   * Limpia el formulario
   */
  limpiarFormulario(): void {
    this.correccionForm.reset();
    this.correccionForm.get('detalle')?.setValue('');
    this.correccionForm.markAsUntouched();
    this.correccionForm.markAsPristine();
  }

  /**
   * Obtiene el conteo de caracteres
   */
  getCharacterCount(): number {
    return this.correccionForm.get('detalle')?.value?.length || 0;
  }

  /**
   * Obtiene la clase CSS para el contador de caracteres
   */
  getCharacterCountClass(): string {
    const count = this.getCharacterCount();
    if (count > 1800) return 'text-danger fw-bold';
    if (count > 1500) return 'text-warning fw-semibold';
    return 'text-muted';
  }

  /**
   * Verifica si el formulario es válido
   */
  get isFormValid(): boolean {
    return this.correccionForm.valid;
  }

  /**
   * Obtiene los errores del campo detalle
   */
  get detalleErrors(): string[] {
    const control = this.correccionForm.get('detalle');
    const errors: string[] = [];

    if (control?.errors && control.touched) {
      if (control.errors['required']) {
        errors.push('El detalle es requerido');
      }
      if (control.errors['minlength']) {
        errors.push('El detalle debe tener al menos 10 caracteres');
      }
      if (control.errors['maxlength']) {
        errors.push('El detalle no puede exceder 2,000 caracteres');
      }
    }

    return errors;
  }
}