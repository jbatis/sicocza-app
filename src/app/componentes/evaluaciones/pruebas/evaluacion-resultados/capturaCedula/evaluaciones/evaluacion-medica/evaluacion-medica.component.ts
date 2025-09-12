import { Component, Input, OnChanges, OnDestroy, SimpleChanges, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors, FormsModule, FormGroup, FormArray } from '@angular/forms';
import { ImcService } from '../../../services/imc.service';
import { PadecimientoItem, PruebaMedicaDTO } from '../../../services/signos-vitales.service';
import { NotificacionService } from '../../../../../../commons/notificacion/notificacion.service';
import { CedulaData } from '../../../models/evaluacion-resultados.model';
import { PruebaMedicaService } from '../../../services/prueba-medica.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map, Subject, takeUntil } from 'rxjs';
import { PruebaStore } from '../../../services/prueba-store.service';
import { FaseEvaluacionEnum } from '../../../../../../commons/enums/fase-evaluacion.enum';
import { CapturaCedulaService } from '../../../services/captura-cedula.service';

@Component({
  selector: 'app-evaluacion-medica',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './evaluacion-medica.component.html',
  styleUrl: './evaluacion-medica.component.css'
})
export class EvaluacionMedicaComponent implements OnChanges, OnDestroy {
  
  private fb = inject(FormBuilder);
  private imcSrv = inject(ImcService);
  private toastService = inject(NotificacionService);
  private pruebaMedicaService = inject(PruebaMedicaService);
  private pruebaStore = inject(PruebaStore);
  private capturaCedulaService = inject(CapturaCedulaService);

  public modoEdicion = signal<boolean>(false);
  public cargando = signal<boolean>(false);
  public guardando = signal<boolean>(false);
  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  readonly opcionesBinarias = ['POSITIVO', 'NEGATIVO'] as const;

  private destroy$ = new Subject<void>();

  // Opciones para Selects
  readonly opcionesSiNo = ['SI', 'NO'] as const;
  readonly opcionesAgudeza = [
    '20/10','20/12','20/15','20/20','20/25','20/30','20/40','20/50','20/70','20/100','20/200'
  ];

  // Sistemas para Padecimientos
  readonly opcionesSistema = [
    'Auditivo',
    'Cardiovascular',
    'Digestivo',
    'Endócrino',
    'Neurológico',
    'Oftalmológico',
    'Osteomuscular',
    'Piel',
    'Respiratorio',
    'Sanguíneo',
    'Urinario'
  ];

  // --- Signals expuestos (readonly)
  readonly peso$!: () => number | null;
  readonly talla$!: () => number | null;
  readonly imc$!: () => number | null;

  // Validador para NNN/NNN (2-3 dígitos / 2-3 dígitos)
  private presionPattern = /^\d{2,3}\/\d{2,3}$/;

  // ID de la prueba médica
  private idPruebaMedica: number | null = null;

  // Formulario reactivo
  public form = this.fb.group({
    id: [null as number | null],
    pesoKg: [null as number | null, [
      Validators.required,
      this.decimalesMaximosValidator(3), // 3 decimales
      Validators.min(0),
      Validators.max(999.999) // 3 enteros + 3 decimales
    ]],
    tallaM: [null as number | null, [
      Validators.required,
      this.decimalesMaximosValidator(2), // 2 decimales
      Validators.min(0.1),
      Validators.max(9.99)  // 1 entero + 2 decimales
    ]],
    imc: [{ value: null as number | null, disabled: true }, [
      Validators.required
    ]],
    tipoImc: [{ value: '', disabled: true }, [
      Validators.required,
      Validators.maxLength(25)
    ]],
    presionArterial: ['', [
      Validators.required,
      Validators.maxLength(7),
      (ctrl: AbstractControl) => this.presionPattern.test((ctrl.value || '').trim()) ? null : { formatoPresion: true }
    ]],
    frecuenciaCardiaca: [null as number | null, [
      Validators.required,
      this.decimalesMaximosValidator(3), // 3 decimales
      Validators.min(0),
      Validators.max(999.999)
    ]],
    glucosa: [null as number | null, [
      Validators.required,
      this.decimalesMaximosValidator(4), // 4 decimales
      Validators.min(0),
      Validators.max(9999.9999) // por seguridad (longitud 4 con 4 decimales no cuadra, se asume tolerancia)
    ]],
    saturacionOxigeno: [null as number | null, [
      Validators.required,
      this.decimalesMaximosValidator(0), // porcentaje entero
      Validators.min(0),
      Validators.max(100)
    ]],
    colTgl: ['', [
      Validators.required,
      Validators.maxLength(25)
    ]],

    // --- Exploración Física ---
    lentes: ['' as 'SI' | 'NO' | '', [Validators.required]],
    cartaSnellenIzq: ['', [Validators.required]],
    cartaSnellenDer: ['', [Validators.required]],
    estenopeicoIzq: ['', [Validators.required]],
    estenopeicoDer: ['', [Validators.required]],

    // --- Resultado de Prueba Auditiva (NUEVO) ---
    weberIzq: ['' as 'POSITIVO' | 'NEGATIVO' | '', [Validators.required]],
    weberDer: ['' as 'POSITIVO' | 'NEGATIVO' | '', [Validators.required]],
    rinneIzq: ['' as 'POSITIVO' | 'NEGATIVO' | '', [Validators.required]],
    rinneDer: ['' as 'POSITIVO' | 'NEGATIVO' | '', [Validators.required]],
    resultadoReflejos: ['', [Validators.required, Validators.maxLength(1000)]],
    tatuajes: ['', [Validators.required, Validators.maxLength(5000)]],

    // --- Padecimientos ---
    padecimientos: this.fb.array<FormGroup>([]),
    antecedentesFamiliares: ['', [Validators.required, Validators.maxLength(5000)]]

  });

  // Acceso rápido al FormArray
  get padecimientosFA(): FormArray<FormGroup> {
    return this.form.controls.padecimientos as FormArray<FormGroup>;
  }

  @Input({ required: true, alias: 'cedulaData' })
  public cedulaData: CedulaData | null = null;

  // Recalcular IMC y Tipo IMC cada vez que cambian peso/talla
  constructor() {
    // 1) Signals desde los controls (con estado inicial y debouncing)
    this.peso$ = toSignal(
      this.form.controls.pesoKg.valueChanges
      .pipe(
        // startWith(this.form.controls.pesoKg.value),
        map(v => this.toNumber(v)),
        debounceTime(150),
        distinctUntilChanged()
      ),
      { initialValue: this.toNumber(this.form.controls.pesoKg.value) }
    );

    this.talla$ = toSignal(
      this.form.controls.tallaM.valueChanges.pipe(
        // startWith(this.form.controls.tallaM.value),
        map(v => this.toNumber(v)),
        debounceTime(150),
        distinctUntilChanged()
      ),
      { initialValue: this.toNumber(this.form.controls.tallaM.value) }
    );

    // 2) Signal derivado para IMC
    this.imc$ = computed(() => {
      const peso = this.peso$();
      const talla = this.talla$();
      return this.imcSrv.calcularIMC(peso, talla); // devuelve number | null
    });

    // 3) Effect: escribe IMC y Tipo al formulario (sin emitir eventos → sin bucles)
    // Recalcular IMC / Tipo IMC con cambios de peso/talla
    effect(() => {
      const imc = this.imc$();
      if (imc != null) {
        this.form.controls.imc.setValue(imc, { emitEvent: false });
        const tipo = this.imcSrv.clasificarIMC(imc);
        this.form.controls.tipoImc.setValue(tipo, { emitEvent: false });
      } else {
        this.form.controls.imc.setValue(null, { emitEvent: false });
        this.form.controls.tipoImc.setValue('', { emitEvent: false });
      }
    });

  }

  ngOnChanges(changes: SimpleChanges): void {
      if (changes['cedulaData'] && this.cedulaData) {
          this.cargar();
        this.capturaCedulaService.isConfiguradaAlertaRiesgo$
        .pipe(takeUntil(this.destroy$))
        .subscribe(value => this.isHabilitadoGuardar.set(value));
      }
  }

  /**
   * Permite cargar los datos de la prueba médica en el formulario.
   * @param pruebaMedicaDTO 
   */
  private doLoadForm(pruebaMedicaDTO: PruebaMedicaDTO) {
    if (pruebaMedicaDTO) {
      this.idPruebaMedica = pruebaMedicaDTO.id ? pruebaMedicaDTO.id : null;
      this.form.patchValue({
        id: pruebaMedicaDTO.id || null,
        // Signos vitales
        pesoKg: pruebaMedicaDTO.pesoKg,
        tallaM: pruebaMedicaDTO.tallaM,
        imc: pruebaMedicaDTO.imc,
        tipoImc: pruebaMedicaDTO.tipoImc,
        presionArterial: pruebaMedicaDTO.presionArterial,
        frecuenciaCardiaca: pruebaMedicaDTO.frecuenciaCardiaca,
        glucosa: pruebaMedicaDTO.glucosa,
        saturacionOxigeno: pruebaMedicaDTO.saturacionOxigeno,
        colTgl: pruebaMedicaDTO.colTgl,
        // Exploración física
        lentes: pruebaMedicaDTO.lentes,
        cartaSnellenIzq: pruebaMedicaDTO.cartaSnellenIzq,
        cartaSnellenDer: pruebaMedicaDTO.cartaSnellenDer,
        estenopeicoIzq: pruebaMedicaDTO.estenopeicoIzq,
        estenopeicoDer: pruebaMedicaDTO.estenopeicoDer,
        // Auditiva
        weberIzq: pruebaMedicaDTO.weberIzq,
        weberDer: pruebaMedicaDTO.weberDer,
        rinneIzq: pruebaMedicaDTO.rinneIzq,
        rinneDer: pruebaMedicaDTO.rinneDer,
        resultadoReflejos: pruebaMedicaDTO.resultadoReflejos,
        tatuajes: pruebaMedicaDTO.tatuajes,
        // Antecedentes familiares
        antecedentesFamiliares: pruebaMedicaDTO.antecedentesFamiliares
      });

      // Reconstruir FormArray de padecimientos
      this.padecimientosFA.clear();
      (pruebaMedicaDTO.padecimientos ?? []).forEach(item => this.padecimientosFA.push(this.newPadecimiento(item)));

      // Notificamos al store de la prueba en curso.
      this.pruebaStore.setPruebaState({
        id: this.idPruebaMedica,
        prueba: FaseEvaluacionEnum.MEDICA
      });

    }

  }

  private cargar(): void {
    this.cargando.set(true);
    this.pruebaMedicaService.getPruebaMedicaByCapturaCedula(this.cedulaData?.idCapturaCedula).subscribe({
      next: (data) => {
        if (data) {
          this.doLoadForm(data);
          this.modoEdicion.set(true);
        } else {
          this.modoEdicion.set(false);
          this.form.reset();
          console.debug('No se encontró información de la prueba médica.');
          // Debe existir al menos 1 registro de Padecimiento
          /* if (this.padecimientosFA.length === 0) {
            this.padecimientosFA.push(this.newPadecimiento());
          } */
        }
      },
      complete: () => this.cargando.set(false),
      error: () => {
        this.cargando.set(false);
        // Asegurar 1 registro mínimo
        //if (this.padecimientosFA.length === 0) this.padecimientosFA.push(this.newPadecimiento());
      }
    });
  }

  // Transformar a MAYÚSCULAS COL/TGL
  onColTglInput(e: Event): void {
    const el = e.target as HTMLInputElement;
    const upper = (el.value || '').toUpperCase();
    this.form.controls.colTgl.setValue(upper, { emitEvent: false });
  }

  getIdCapturaCedula(): number | null {
    return this.cedulaData?.idCapturaCedula || null;
  }

  // Enviar
  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastService.show('Por favor, complete todos los campos requeridos.', 'warning');
      return;
    }
    this.guardando.set(true);

    const payload: PruebaMedicaDTO = {
      //id: this.idPruebaMedica ? this.idPruebaMedica : null,
      id: this.form.controls.id.value || null,
      // --- Signos Vitales ---
      pesoKg: this.form.controls.pesoKg.value,
      tallaM: this.form.controls.tallaM.value,
      imc: this.form.controls.imc.value,
      tipoImc: this.form.controls.tipoImc.value || '',
      presionArterial: (this.form.controls.presionArterial.value || '').trim(),
      frecuenciaCardiaca: this.form.controls.frecuenciaCardiaca.value,
      glucosa: this.form.controls.glucosa.value,
      saturacionOxigeno: this.form.controls.saturacionOxigeno.value,
      colTgl: this.form.controls.colTgl.value || '',

      // --- Exploración Física ---
      lentes: (this.form.controls.lentes.value as 'SI' | 'NO'),
      cartaSnellenIzq: this.form.controls.cartaSnellenIzq.value || '',
      cartaSnellenDer: this.form.controls.cartaSnellenDer.value || '',
      estenopeicoIzq: this.form.controls.estenopeicoIzq.value || '',
      estenopeicoDer: this.form.controls.estenopeicoDer.value || '',

      // --- Resultado de Prueba Auditiva (NUEVO) ---
      weberIzq: (this.form.controls.weberIzq.value as 'POSITIVO' | 'NEGATIVO'),
      weberDer: (this.form.controls.weberDer.value as 'POSITIVO' | 'NEGATIVO'),
      rinneIzq: (this.form.controls.rinneIzq.value as 'POSITIVO' | 'NEGATIVO'),
      rinneDer: (this.form.controls.rinneDer.value as 'POSITIVO' | 'NEGATIVO'),
      resultadoReflejos: this.form.controls.resultadoReflejos.value || '',
      tatuajes: this.form.controls.tatuajes.value || '',

      padecimientos: this.padecimientosFA.controls.map(g => ({
        id: g.get('id')?.value || null,
        sistema: g.get('sistema')?.value || '',
        patologias: g.get('patologias')?.value || '',
        estatusPadecimiento: g.get('estatusPadecimiento')?.value || '',
      })),
      antecedentesFamiliares: this.form.controls.antecedentesFamiliares.value || ''

    };

    const idCapturaCedula = this.getIdCapturaCedula();
    const obs = this.modoEdicion() ? this.pruebaMedicaService.update(payload) : this.pruebaMedicaService.create(idCapturaCedula, payload);
    obs.subscribe({
      next: (resp) => {
        this.modoEdicion.set(true);
        this.doLoadForm(resp);
        this.toastService.show('Prueba médica guardada correctamente.', 'success');
      },
      error: (err) => {
        this.toastService.show('Error al guardar la prueba médica.', 'error');
        console.error(err);
      },
      complete: () => this.guardando.set(false)
    });
  }

  // Helpers de validación
  isInvalid(name: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[name];
    return !!(ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  errorMsg(name: keyof typeof this.form.controls): string | null {
    const ctrl = this.form.controls[name];
    if (!ctrl.errors) return null;

    if (ctrl.errors['required']) return 'Campo obligatorio.';
    if (ctrl.errors['maxlength']) return `Longitud máxima excedida.`;
    if (ctrl.errors['min']) return `Valor inferior al mínimo permitido.`;
    if (ctrl.errors['max']) return `Valor superior al máximo permitido.`;
    if (ctrl.errors['formatoPresion']) return `Formato inválido (use NNN/NNN).`;
    if (ctrl.errors['decimalesMaximos']) return ctrl.errors['decimalesMaximos'];
    return 'Valor inválido.';
  }

  private decimalesMaximosValidator(maxDecimales: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const val = control.value;
      if (val == null || val === '') return null;
      if (typeof val !== 'number') return { decimalesMaximos: 'Debe ser numérico.' };
      const partes = val.toString().split('.');
      const decs = partes[1]?.length ?? 0;
      if (decs > maxDecimales) {
        return { decimalesMaximos: `Máximo ${maxDecimales} decimales.` };
      }
      return null;
    };
  }

  public remainingLen(ctrl: AbstractControl | null, max: number): number {
    const v = (ctrl?.value ?? '') as string;
    return Math.max(0, max - v.length);
  }

  public nearLimit(remaining: number, max: number): boolean {
    // rojo cuando queda <= 10% del máximo (umbral ligero)
    return remaining <= Math.ceil(max * 0.10);
  }

    // Factory actualizada
  public newPadecimiento(data?: PadecimientoItem): FormGroup {
    return this.fb.group({
      id: [data?.id ?? null],
      sistema: [data?.sistema ?? '', [Validators.required, Validators.maxLength(15)]],
      patologias: [data?.patologias ?? '', [Validators.required, Validators.maxLength(350)]],
      estatusPadecimiento: [data?.estatusPadecimiento ?? '', [Validators.required, Validators.maxLength(500)]],
    });
  }

  public agregarPadecimiento(): void {
    this.padecimientosFA.push(this.newPadecimiento());
  }

  public eliminarPadecimiento(i: number): void {
    if (this.padecimientosFA.length > 1) {
      this.padecimientosFA.removeAt(i);
    }
  }

  private toNumber(v: any): number | null {
    if (v === null || v === undefined || v === '') return null;
    const n = typeof v === 'number' ? v : Number(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  }

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}