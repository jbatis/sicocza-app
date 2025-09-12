import { Component, Input, OnChanges, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators
} from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  Adulterante, AdulteranteItem, EstudioConfirmatorioItem, EvaluacionToxicologicaDTO,
  PrescripcionItem, ResultadoAdulteracion, ResultadoConfirmatorio, ResultadoRapida,
  SiNo, Sustancia, SustanciaItem
} from '../../../models/toxicologia.model';
import { PruebaEvaluacionToxicologicaService } from './../../../services/prueba-toxicologica.service';
import { CedulaData } from '../../../models/evaluacion-resultados.model';
import { startWith, Subject, takeUntil } from 'rxjs';
import { PruebaStore } from '../../../services/prueba-store.service';
import { NotificacionService } from '../../../../../../commons/notificacion/notificacion.service';
import { FaseEvaluacionEnum } from '../../../../../../commons/enums/fase-evaluacion.enum';
import { CapturaCedulaService } from '../../../services/captura-cedula.service';


@Component({
  selector: 'app-prueba-toxicologica',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './prueba-toxicologica.component.html',
  styleUrls: ['./prueba-toxicologica.component.css']
})
export class PruebaToxicologicaComponent implements OnChanges, OnDestroy {

  @Input({ required: true, alias: 'cedulaData' })
  public cedulaData: CedulaData | null = null;

  private fb = inject(FormBuilder);
  private pruebaEvaluacionToxicologicaService = inject(PruebaEvaluacionToxicologicaService);
  private pruebaStore: PruebaStore = inject(PruebaStore);
  private toastService = inject(NotificacionService);
  private capturaCedulaService = inject(CapturaCedulaService);

  private destroy$ = new Subject<void>();

  // Catálogos
  readonly cat = this.pruebaEvaluacionToxicologicaService.getCatalogos();

  private idCapturaCedula: number | null = null;
  private idPruebaToxicologica = signal<number | null>(null); // null -> alta; != null -> update

  // Flags UI
  loading = signal(false);
  guardando = signal(false);
  submitted = signal(false);
  isAlta = computed(() => this.idPruebaToxicologica() == null || this.idPruebaToxicologica() === 0);
  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  // Form principal
  public form = this.fb.group({
    // === Resultado Toxicológico ===
    aplicaPruebaTox: this.fb.control<SiNo>('NO', { validators: [Validators.required] }),
    numeroCadenaCustodia: this.fb.control<string | null>(null, []),
    resultadoPruebaRapida: this.fb.control<ResultadoRapida | null>(null, []),
    resultadoAdulteracion: this.fb.control<ResultadoAdulteracion | null>(null, []),
    sustancias: this.fb.array<FormGroup<{
      idSustancia: FormControl<number | null>;
      sustancia: FormControl<Sustancia | null>;
    }>>([]),
    adulterantes: this.fb.array<FormGroup<{
      idAdulterante: FormControl<number | null>;
      adulterante: FormControl<Adulterante | null>;
    }>>([]),

    // === Estudio Confirmatorio ===
    retieneMuestra: this.fb.control<SiNo>('NO', []),
    estudiosConfirmatorios: this.fb.array<FormGroup<{
      idEstudioConfirmatorio: FormControl<number | null>;
      fechaEnvio: FormControl<string | null>;
      fechaResultado: FormControl<string | null>;
      metabolito: FormControl<Sustancia | null>;
      resultado: FormControl<ResultadoConfirmatorio | null>;
    }>>([]),

    // === Prescripción Médica ===
    requiereMedicamentoControlado: this.fb.control<SiNo>('NO', { validators: [Validators.required] }),
    prescripciones: this.fb.array<FormGroup<{
      idPrescripcion: FormControl<number | null>;
      padecimiento: FormControl<string | null>;
      medicamento: FormControl<string | null>;
      cuentaReceta: FormControl<SiNo | null>;
      expedicion: FormControl<string | null>;
      nombreMedico: FormControl<string | null>;
      cedulaProfesional: FormControl<string | null>;
    }>>([])
  });

  // Getters cómodos
  // Sustancias
  get sustanciasFA() {
    return this.form.get('sustancias') as FormArray<
      FormGroup<{ 
        idSustancia: FormControl<number | null>;
        sustancia: FormControl<Sustancia | null>;
      }>
    >;
  }

  // Adulterantes
  get adulterantesFA() {
    return this.form.get('adulterantes') as FormArray<
      FormGroup<{ 
        idAdulterante: FormControl<number | null>;
        adulterante: FormControl<Adulterante | null>;
      }>
    >;
  }

  // Estudios confirmatorios
  get estudiosFA() {
    return this.form.get('estudiosConfirmatorios') as FormArray<
      FormGroup<{
        idEstudioConfirmatorio: FormControl<number | null>;
        fechaEnvio: FormControl<string | null>;
        fechaResultado: FormControl<string | null>;
        metabolito: FormControl<Sustancia | null>;
        resultado: FormControl<ResultadoConfirmatorio | null>;
      }>
    >;
  }

  // Prescripciones
  get prescripcionesFA() {
    return this.form.get('prescripciones') as FormArray<
      FormGroup<{
        idPrescripcion: FormControl<number | null>;
        padecimiento: FormControl<string | null>;
        medicamento: FormControl<string | null>;
        cuentaReceta: FormControl<SiNo | null>;
        expedicion: FormControl<string | null>;
        nombreMedico: FormControl<string | null>;
        cedulaProfesional: FormControl<string | null>;
      }>
    >;
  }

  // auxiliares:
  private ctrl = (name: string) => this.form.get(name)!;

  // Signals de los controles
  aplicaPruebaToxSig = toSignal(
    this.ctrl('aplicaPruebaTox').valueChanges.pipe(startWith(this.ctrl('aplicaPruebaTox').value)),
    { initialValue: this.ctrl('aplicaPruebaTox').value as 'SI' | 'NO' | null }
  );

  // (opcional) otros si los usas:
  resultadoPruebaRapidaSig = toSignal(
    this.ctrl('resultadoPruebaRapida').valueChanges.pipe(startWith(this.ctrl('resultadoPruebaRapida').value)),
    { initialValue: this.ctrl('resultadoPruebaRapida').value as 'NEGATIVO' | 'POSITIVO' | 'PENDIENTE' | null }
  );

  resultadoAdulteracionSig = toSignal(
    this.ctrl('resultadoAdulteracion').valueChanges.pipe(startWith(this.ctrl('resultadoAdulteracion').value)),
    { initialValue: this.ctrl('resultadoAdulteracion').value as 'SIN ADULTERACIONES' | 'CON ADULTERACIONES' | null }
  );

  retieneMuestraSig = toSignal(
    this.ctrl('retieneMuestra').valueChanges.pipe(startWith(this.ctrl('retieneMuestra').value)),
    { initialValue: this.ctrl('retieneMuestra').value as 'SI' | 'NO' | null }
  );

  requieteMedicamentoControladoSig = toSignal(
    this.ctrl('requiereMedicamentoControlado').valueChanges.pipe(startWith(this.ctrl('requiereMedicamentoControlado').value)),
    { initialValue: this.ctrl('requiereMedicamentoControlado').value as 'SI' | 'NO' | null }
  );

  // Computed para vistas condicionales
  public aplicaTox = computed(() => this.aplicaPruebaToxSig() === 'SI');
  public mostrarSustancias = computed(() => this.resultadoPruebaRapidaSig() === 'POSITIVO');
  public mostrarAdulterantes = computed(() => this.resultadoAdulteracionSig() === 'CON ADULTERACIONES');
  public mostrarEstudioConfirmatorio = computed(() => this.resultadoPruebaRapidaSig() === 'POSITIVO');
  public retieneMuestra = computed(() => this.retieneMuestraSig() === 'SI');
  public requiereMedControlado = computed(() => this.requieteMedicamentoControladoSig() === 'SI');

  // Ayuda para casteo en template
  public asFormControl<T>(c: any) { 
    return c as FormControl<T>; 
  }

  constructor() {
    // config reglas dinámicas
    this.wireRules();
  }

  // Detecta cambios en las entradas
  public ngOnChanges() {
    if (this.cedulaData?.idCapturaCedula) {
      this.capturaCedulaService.isConfiguradaAlertaRiesgo$
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => this.isHabilitadoGuardar.set(value));
      this.idCapturaCedula = this.cedulaData.idCapturaCedula;
      this.loading.set(true);
      this.pruebaEvaluacionToxicologicaService.getPruebaByCapturaCedula(this.idCapturaCedula).
      pipe(takeUntil(this.destroy$)).
      subscribe({
        next: (dto) => {
          if (dto) {
            this.patchFromDto(dto);
          }
          this.loading.set(false);
        },
        error: (e) => {
          if (e.status === 404) {
            console.info('Prueba Toxicológica no encontrada');
          } else {
            console.error('Error al cargar Prueba Toxicológica:', e);
          }
          this.loading.set(false);
        },
      });
    }
  }

  // Llenado del formulario desde DTO
  private patchFromDto(dto: EvaluacionToxicologicaDTO) {
    this.idPruebaToxicologica.set(dto.idPrueba ?? null);
    // Actualizamos el estado de la prueba en el store
    this.pruebaStore.setPruebaState({
      id: dto.idPrueba ?? null,
      prueba: FaseEvaluacionEnum.TOXICOLOGICA
    });
    this.form.patchValue({
      aplicaPruebaTox: dto.aplicaPruebaTox ?? 'NO',
      numeroCadenaCustodia: dto.numeroCadenaCustodia ?? null,
      resultadoPruebaRapida: dto.resultadoPruebaRapida ?? null,
      resultadoAdulteracion: dto.resultadoAdulteracion ? dto.resultadoAdulteracion.replace(/_/g, ' ') as ResultadoAdulteracion: null,
      retieneMuestra: dto.retieneMuestra ?? 'NO',
      requiereMedicamentoControlado: dto.requiereMedicamentoControlado ?? 'NO'
    });

    // Sustancias
    this.sustanciasFA.clear();
    if (dto.sustancias && dto.sustancias.length > 0) {
      dto.sustancias.forEach(s => {
        this.sustanciasFA.push(this.fb.group({
          idSustancia: this.fb.control<number | null>(null),
          sustancia: this.fb.control<Sustancia | null>(s.sustancia, [Validators.required])
        }));
      });
    }

    // Adulterantes
    this.adulterantesFA.clear();
    if (dto.adulterantes && dto.adulterantes.length > 0) {
      dto.adulterantes.forEach(a => {
        this.adulterantesFA.push(this.fb.group({
          idAdulterante: this.fb.control<number | null>(null),
          adulterante: this.fb.control<Adulterante | null>(a.adulterante, [Validators.required])
        }));
      });
    }

    // Estudios Confirmatorios
    this.estudiosFA.clear();
    if (dto.estudiosConfirmatorios && dto.estudiosConfirmatorios.length > 0) {
      dto.estudiosConfirmatorios.forEach(e => {
        this.estudiosFA.push(this.fb.group({
          idEstudioConfirmatorio: this.fb.control<number | null>(e.idEstudioConfirmatorio ?? null, [Validators.required]),
          fechaEnvio: this.fb.control<string | null>(e.fechaEnvio ?? null, [Validators.required]),
          fechaResultado: this.fb.control<string | null>(e.fechaResultado ?? null, [Validators.required]),
          metabolito: this.fb.control<Sustancia | null>(e.metabolito ?? null, [Validators.required]),
          resultado: this.fb.control<ResultadoConfirmatorio | null>(e.resultado ?? null, [Validators.required])
        }));
      });
    }

    // Prescripciones
    this.prescripcionesFA.clear();
    if (dto.prescripciones && dto.prescripciones.length > 0) {
      dto.prescripciones.forEach(p => {
        this.prescripcionesFA.push(this.fb.group({
          idPrescripcion: this.fb.control<number | null>(p.idPrescripcion ?? null, [Validators.required]),
          padecimiento: this.fb.control<string | null>(p.padecimiento ?? null, [Validators.required, Validators.maxLength(100)]),
          medicamento: this.fb.control<string | null>(p.medicamento ?? null, [Validators.required, Validators.maxLength(100)]),
          cuentaReceta: this.fb.control<SiNo | null>(p.cuentaReceta ?? null, [Validators.required]),
          expedicion: this.fb.control<string | null>(p.expedicion ?? null, [Validators.required, Validators.maxLength(50)]),
          nombreMedico: this.fb.control<string | null>(p.nombreMedico ?? null, [Validators.required, Validators.maxLength(150)]),
          cedulaProfesional: this.fb.control<string | null>(p.cedulaProfesional ?? null, [Validators.required, Validators.maxLength(20)])
        }));
      });
    }

    // Asegurarse de que los controles reactivos se actualicen correctamente
    this.form.updateValueAndValidity();
  }

  // ====== Builders de filas ======
  private buildSustancia(): FormGroup<{ idSustancia: FormControl<number | null>; sustancia: FormControl<Sustancia | null> }> {
    return this.fb.group({
      idSustancia: this.fb.control<number | null>(null),
      sustancia: this.fb.control<Sustancia | null>(null, [Validators.required])
    });
  }

  private buildAdulterante(): FormGroup<{ idAdulterante: FormControl<number | null>; adulterante: FormControl<Adulterante | null> }> {
    return this.fb.group({
      idAdulterante: this.fb.control<number | null>(null),
      adulterante: this.fb.control<Adulterante | null>(null, [Validators.required])
    });
  }

  private buildEstudio(): FormGroup<{
    idEstudioConfirmatorio: FormControl<number | null>;
    fechaEnvio: FormControl<string | null>;
    fechaResultado: FormControl<string | null>;
    metabolito: FormControl<Sustancia | null>;
    resultado: FormControl<ResultadoConfirmatorio | null>;
  }> {
    return this.fb.group({
      idEstudioConfirmatorio: this.fb.control<number | null>(null),
      fechaEnvio: this.fb.control<string | null>(null, [Validators.required]),
      fechaResultado: this.fb.control<string | null>(null, [Validators.required]),
      metabolito: this.fb.control<Sustancia | null>(null, [Validators.required]),
      resultado: this.fb.control<ResultadoConfirmatorio | null>(null, [Validators.required]),
    });
  }

  private buildPrescripcion(): FormGroup<{
    idPrescripcion: FormControl<number | null>;
    padecimiento: FormControl<string | null>;
    medicamento: FormControl<string | null>;
    cuentaReceta: FormControl<SiNo | null>;
    expedicion: FormControl<string | null>;
    nombreMedico: FormControl<string | null>;
    cedulaProfesional: FormControl<string | null>;
  }> {
    return this.fb.group({
      idPrescripcion: this.fb.control<number | null>(null),
      padecimiento: this.fb.control<string | null>(null, [Validators.required, Validators.maxLength(100)]),
      medicamento: this.fb.control<string | null>(null, [Validators.required, Validators.maxLength(100)]),
      cuentaReceta: this.fb.control<SiNo | null>(null, [Validators.required]),
      expedicion: this.fb.control<string | null>(null, [Validators.required]),
      nombreMedico: this.fb.control<string | null>(null, [Validators.required, Validators.maxLength(150)]),
      cedulaProfesional: this.fb.control<string | null>(null, [Validators.required, Validators.maxLength(20)])
    });
  }

  // ====== Reglas/validaciones dinámicas ======
  private wireRules() {
    // Regla 1: aplicaPruebaTox
    this.form.get('aplicaPruebaTox')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        const required = val === 'SI';
        this.toggleControl('numeroCadenaCustodia', required, [Validators.required, Validators.maxLength(20)]);
        this.toggleControl('resultadoPruebaRapida', required, [Validators.required]);
        this.toggleControl('resultadoAdulteracion', required, [Validators.required]);

        if (!required) {
          this.sustanciasFA.clear();
          this.adulterantesFA.clear();
          this.form.patchValue({
            numeroCadenaCustodia: null,
            resultadoPruebaRapida: null,
            resultadoAdulteracion: null
          }, { emitEvent: false });
        }
      });

    // Regla 2: resultadoPruebaRapida -> Sustancias
    this.form.get('resultadoPruebaRapida')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        const show = val === 'POSITIVO';
        if (show && this.sustanciasFA.length === 0) {
          this.sustanciasFA.push(this.buildSustancia());
        }
        if (!show) this.sustanciasFA.clear();
      });

    // Regla 3: resultadoAdulteracion -> Adulterantes
    this.form.get('resultadoAdulteracion')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        const show = val === 'CON ADULTERACIONES';
        if (show && this.adulterantesFA.length === 0) {
          this.adulterantesFA.push(this.buildAdulterante());
        }
        if (!show) this.adulterantesFA.clear();
      });

    // Regla 6 & 7: Estudio Confirmatorio
    this.form.get('retieneMuestra')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        const need = val === 'SI';
        if (need && this.estudiosFA.length === 0) {
          this.estudiosFA.push(this.buildEstudio());
        }
        if (!need) this.estudiosFA.clear();
      });

    // Si cambia resultadoPruebaRapida a distinto de POSITIVO, ocultar estudio confirmatorio
    this.form.get('resultadoPruebaRapida')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        if (val !== 'POSITIVO') {
          this.form.patchValue({ retieneMuestra: 'NO' }, { emitEvent: true });
          this.estudiosFA.clear();
        }
      });

    // Regla 8–11: Prescripción Médica
    this.form.get('requiereMedicamentoControlado')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        if (val === 'SI') {
          if (this.prescripcionesFA.length === 0) {
            this.prescripcionesFA.push(this.buildPrescripcion());
          }
        } else {
          this.prescripcionesFA.clear();
        }
      });

    // Cada item de prescripción: cuando cuentaReceta=SI, obligar 3 campos
    effect(() => {
      // reactivo a la longitud
      const len = this.prescripcionesFA.length;
      for (let i = 0; i < len; i++) {
        const group = this.prescripcionesFA.at(i) as FormGroup;
        const cuenta = group.get('cuentaReceta')!.value as SiNo | null;
        const need = cuenta === 'SI';
        this.toggleChild(group, 'expedicion', need, [Validators.required]);
        this.toggleChild(group, 'nombreMedico', need, [Validators.required, Validators.maxLength(150)]);
        this.toggleChild(group, 'cedulaProfesional', need, [Validators.required, Validators.maxLength(20)]);
      }
    });
  }

  private toggleControl(name: string, required: boolean, validators: any[]) {
    const ctrl = this.form.get(name)!;
    ctrl.clearValidators();
    if (required) ctrl.addValidators(validators);
    ctrl.updateValueAndValidity({ emitEvent: false });
  }

  private toggleChild(group: FormGroup, name: string, required: boolean, validators: any[]) {
    const ctrl = group.get(name)!;
    ctrl.clearValidators();
    if (required) ctrl.addValidators(validators);
    ctrl.updateValueAndValidity({ emitEvent: false });
  }

  // ====== Acciones UI ======
  agregarSustancia() { this.sustanciasFA.push(this.buildSustancia()); }
  eliminarSustancia(i: number) {
    if (this.sustanciasFA.length > 1) this.sustanciasFA.removeAt(i);
  }

  agregarAdulterante() { this.adulterantesFA.push(this.buildAdulterante()); }
  eliminarAdulterante(i: number) {
    if (this.adulterantesFA.length > 1) this.adulterantesFA.removeAt(i);
  }

  agregarEstudio() { this.estudiosFA.push(this.buildEstudio()); }
  eliminarEstudio(i: number) {
    if (this.estudiosFA.length > 1) this.estudiosFA.removeAt(i);
  }

  agregarPrescripcion() { this.prescripcionesFA.push(this.buildPrescripcion()); }
  eliminarPrescripcion(i: number) {
    if (this.prescripcionesFA.length > 0) this.prescripcionesFA.removeAt(i);
  }

  // ====== Envío ======
  onSubmit() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    // Formulario válido
    const payload: EvaluacionToxicologicaDTO = this.toDTO();
    if (this.isAlta()) { 
      // Alta
      this.doGuardar(payload);
    } else {
      // Actualización
      this.doActualizar(payload);
    }
  }

  /**
   * @param payload Datos a actualizar
   * Realiza la actualización
   */
  private doActualizar(payload: EvaluacionToxicologicaDTO) {
    if (!this.idPruebaToxicologica()) {
      throw new Error('ID de prueba toxicológica es requerido para actualizar.');
    }
    this.guardando.set(true);
    this.pruebaEvaluacionToxicologicaService.actualizar(this.idPruebaToxicologica(), payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.guardando.set(false);
          // 1) apaga submitted para que no sigan los mensajes globales
          this.submitted.set(false);
          // 2) deja los valores (no resetea), pero limpia el estado de error/dirty
          this.form.updateValueAndValidity({ emitEvent: false });
          // 3) si el backend devolvió datos “canonizados”, opcionalmente refléjalos
          this.patchFromDto(res);
          // 4) notifica éxito
          this.toastService.show('Datos actualizados correctamente.', 'success');
        },
        error: () => {
          this.guardando.set(false);
          this.toastService.show('Error al actualizar los datos. Intenta más tarde.', 'error');
          // El formulario queda con los datos que el usuario capturó, para que intente de nuevo
        }
      });
  }

  /**
   * @param payload Datos a guardar
   * Realiza el guardado
   */
  private doGuardar(payload: EvaluacionToxicologicaDTO) {
    if (!this.idCapturaCedula) {
      throw new Error('ID de captura de cédula es requerido para guardar la prueba toxicológica.');
    }
    this.guardando.set(true);
    this.pruebaEvaluacionToxicologicaService.guardar(this.idCapturaCedula, payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.guardando.set(false);
          // 1) apaga submitted para que no sigan los mensajes globales
          this.submitted.set(false);
          // 2) deja los valores (no resetea), pero limpia el estado de error/dirty
          this.form.updateValueAndValidity({ emitEvent: false });
          // 3) si el backend devolvió datos “canonizados”, opcionalmente refléjalos
          this.patchFromDto(res);
          // 4) notifica éxito
          this.toastService.show('Datos guardados correctamente.', 'success');
        },
        error: () => {
          this.guardando.set(false);
          this.toastService.show('Error al guardar los datos. Intenta más tarde.', 'error');
          // El formulario queda con los datos que el usuario capturó, para que intente de nuevo
        }
      });
  }


  // Convierte el formulario a DTO
  private toDTO(): EvaluacionToxicologicaDTO {
    const v = this.form.value;
    return {
      aplicaPruebaTox: v.aplicaPruebaTox!,
      numeroCadenaCustodia: v.numeroCadenaCustodia ?? undefined,
      resultadoPruebaRapida: v.resultadoPruebaRapida ?? undefined,
      resultadoAdulteracion: v.resultadoAdulteracion ?? undefined,
      sustancias: (v.sustancias ?? []).map((x: any) => ({ sustancia: x.sustancia })) as SustanciaItem[],
      adulterantes: (v.adulterantes ?? []).map((x: any) => ({ adulterante: x.adulterante })) as AdulteranteItem[],
      retieneMuestra: v.retieneMuestra ?? undefined,
      estudiosConfirmatorios: (v.estudiosConfirmatorios ?? []).map((e: any) => ({
        fechaEnvio: e.fechaEnvio, fechaResultado: e.fechaResultado, metabolito: e.metabolito, resultado: e.resultado
      })) as EstudioConfirmatorioItem[],
      requiereMedicamentoControlado: v.requiereMedicamentoControlado!,
      prescripciones: (v.prescripciones ?? []).map((p: any) => ({
        padecimiento: p.padecimiento,
        medicamento: p.medicamento,
        cuentaReceta: p.cuentaReceta,
        expedicion: p.expedicion ?? undefined,
        nombreMedico: p.nombreMedico ?? undefined,
        cedulaProfesional: p.cedulaProfesional ?? undefined,
      })) as PrescripcionItem[]
    };
  }

  invalid(path: string){ const c=this.form.get(path); return !!c && c.invalid && (c.touched||this.submitted()); }
  invalidInArray(g: FormGroup, name: string){ const c=g.get(name); return !!c && c.invalid && (c.touched||this.submitted()); }
  errorMsg(c: AbstractControl | null, label: string, maxLen?: number) {
    if(!c||!c.errors) return null;
    const e=c.errors;
    if(e['required']) return `“${label}” es obligatorio.`;
    if(e['maxlength']) return `“${label}” excede el máximo de ${maxLen ?? e['maxlength'].requiredLength} caracteres.`;
    if(e['minArray']) return `Debes capturar al menos ${e['minArray'].min} registro(s) en “${label}”.`;
    return `Campo inválido en “${label}”.`;
  }


  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.pruebaStore.clear();
  }

}
