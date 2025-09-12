import { Component, inject, Input, signal, computed, OnChanges, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PruebaPsicotecnicaService } from '../../../services/prueba-psicotecnica.service';
import { 
  DeteccionTecnicaKey,
  PruebaKey,
  PruebaPsicotecnicaDTO,
  ResultadoPreguntaRow,
  ResultadoPsicotecnicoRow,
  SistemaCalifKey,
  TecnicaKey
} from '../../../models/psicotecnica.models';
import { CedulaData } from '../../../models/evaluacion-resultados.model';
import { Subject, takeUntil } from 'rxjs';
import { NotificacionService } from '../../../../../../commons/notificacion/notificacion.service';
import { ConfirmacionComponent } from '../../../../../../commons/confirmacion/confirmacion.component';
import { NotificacionComponent } from '../../../../../../commons/notificacion/notificacion.component';
import { GestorDocumentoService } from '../../../../../../commons/service/gestor-documento.service';
import { PruebaStore } from '../../../services/prueba-store.service';
import { FaseEvaluacionEnum } from '../../../../../../commons/enums/fase-evaluacion.enum';
import { CapturaCedulaService } from '../../../services/captura-cedula.service';

@Component({
  selector: 'app-evaluacion-psicotecnica',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, 
    NotificacionComponent,
    ConfirmacionComponent
  ],
  templateUrl: './evaluacion-psicotecnica.component.html'
})
export class EvaluacionPsicotecnicaComponent implements OnChanges, OnDestroy {

  private fb = inject(FormBuilder);
  public toastService = inject(NotificacionService);
  private pruebaPsicotecnicaService = inject(PruebaPsicotecnicaService);
  private gestorDocumentoService: GestorDocumentoService = inject(GestorDocumentoService);
  private pruebaStore: PruebaStore = inject(PruebaStore);
  private capturaCedulaService = inject(CapturaCedulaService);

  private destroy$ = new Subject<void>();

  private idCapturaCedula: number | null = null;

  private idPruebaPsicotecnica = signal<number | null>(null); // null -> alta; != null -> update
  loading = signal(false);
  saving = signal(false);
  isAlta = computed(() => this.idPruebaPsicotecnica() == null || this.idPruebaPsicotecnica() === 0);

  @Input({ required: true, alias: 'cedulaData' })
  public cedulaData: CedulaData | null = null;

  // Catálogos
  public tecnicas: TecnicaKey[] = ['MGQT','DLST','ZCT','OTRA','NO APLICA'];
  public sistemas: SistemaCalifKey[] = [
    'ANÁLISIS GLOBAL','ESCALA DE 3 PUNTOS','4TO. GRÁFICO / ESCALA DE 3 PUNTOS','OSS-3','ESS','ESCALA DE 7 PUNTOS','REPLANTEAMIENTO','NO APLICA'
  ];
  public calificaciones = Array.from({length: 25}, (_,i)=> i-12); // -12..12
  public detecciones: DeteccionTecnicaKey[] = ['SI','NO','NO CONCLUYENTE','DISTORSIÓN'];
  public pruebas: PruebaKey[] = ['CIBG','ZAVIC'];

  // Estado UI
  public guardando = signal(false);
  public modoEdicion = computed(() => this.idPruebaPsicotecnica() !== null);
  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  // Archivos imágenes (solo se envían en INSERT)
  public archivoFactores: File | null = null;
  public archivoEscenarios: File | null = null;

  // Formulario lo inicializamos.
  public form = this.fb.group({
    tecnica: this.fb.control<TecnicaKey | null>(null),
    sistemaCalificacion: this.fb.control<SistemaCalifKey | null>(null),
    resultadosPreguntas: this.fb.array<FormGroup>([]), // 0..N
    resultadosPsicotecnicos: this.fb.array<FormGroup>([
      this.nuevaFilaResultadoPsicotecnico()
    ]), // 1..N, obligatorio al menos 1

    textos: this.fb.group({
      resultadoTecnico: this.fb.control<string>('', [Validators.required, Validators.maxLength(10)]),
      tendencia: this.fb.control<string>('', [Validators.required, Validators.maxLength(200)]),
      descripcion: this.fb.control<string>('', [Validators.required, Validators.maxLength(500)]),

      factoresInterpretacionTexto: this.fb.control<string>('', [Validators.required, Validators.maxLength(5000)]),
      escenariosIntegridadTexto: this.fb.control<string>('', [Validators.required, Validators.maxLength(5000)]),
    }),

    imagenes: this.fb.group({
      factoresInterpretacion: this.fb.group({
        idDocumento: this.fb.control<number | null>(null)
      }),
      escenariosIntegridad: this.fb.group({
        idDocumento: this.fb.control<number | null>(null)
      })
    })
  });

  constructor() {}

  // Detecta cambios en las entradas
  ngOnChanges() {
    if (this.cedulaData?.idCapturaCedula) {
      this.capturaCedulaService.isConfiguradaAlertaRiesgo$
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => this.isHabilitadoGuardar.set(value));
      this.idCapturaCedula = this.cedulaData.idCapturaCedula;
      this.loading.set(true);
      this.pruebaPsicotecnicaService.getPruebaPsicotecnicaByCapturaCedula(this.idCapturaCedula).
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
            console.info('Prueba Psicotécnica no encontrada');
          } else {
            console.error('Error al cargar Prueba Psicotécnica:', e);
          }
          this.loading.set(false);
        },
      });
    }
  }

  // Llenamos el formulario desde DTO.
  private patchFromDto(dto: PruebaPsicotecnicaDTO) {
    // aqui ya debe de ser editable.
    this.idPruebaPsicotecnica.set(dto.idPruebaPsicotecnica);
    this.form.patchValue({
      tecnica: dto.tecnica,
      sistemaCalificacion: dto.sistemaCalificacion,
      textos: {
        resultadoTecnico: dto.textos.resultadoTecnico,
        tendencia: dto.textos.tendencia,
        descripcion: dto.textos.descripcion,
        // imagenes
        factoresInterpretacionTexto: dto.textos.factoresInterpretacionTexto,
        escenariosIntegridadTexto: dto.textos.escenariosIntegridadTexto,
      },
      imagenes: {
        factoresInterpretacion: {
          idDocumento: dto.imagenes.factoresInterpretacion.idDocumento
        },
        escenariosIntegridad: {
          idDocumento: dto.imagenes.escenariosIntegridad.idDocumento
        }
      }
    });

    // Parchar resultados de preguntas
    this.faPreguntas.clear();
    dto.resultadosPreguntas.forEach(row => {
      this.faPreguntas.push(this.nuevaFilaResultadoPregunta(row));
    });

    // Parchar resultados psicotécnicos
    this.faPsicotecnicos.clear();
    dto.resultadosPsicotecnicos.forEach(row => {
      this.faPsicotecnicos.push(this.nuevaFilaResultadoPsicotecnico(row));
    });

    // Actualizamos el estado de la prueba en el store
    this.pruebaStore.setPruebaState({
      id: dto.idPruebaPsicotecnica ?? null,
      prueba: FaseEvaluacionEnum.PSICOTECNICA
    });

  }

  // Helpers de acceso
  get faPreguntas(): FormArray<FormGroup> { return this.form.get('resultadosPreguntas') as FormArray<FormGroup>; }
  get faPsicotecnicos(): FormArray<FormGroup> { return this.form.get('resultadosPsicotecnicos') as FormArray<FormGroup>; }

  // Contadores de caracteres (en rojo si <=1000)
  public restantes(controlPath: string, max: number): number {
    const ctrl = this.form.get(controlPath) as FormControl<string>;
    return max - (ctrl?.value?.length || 0);
  }
  public esCritico(restantes: number) { return restantes <= 1000; }

  // Fábricas de filas
  private nuevaFilaResultadoPregunta(row?: Partial<ResultadoPreguntaRow>) {
    return this.fb.group({
      id: this.fb.control<number | null>(row?.id ?? null),

      // Usa el objeto de opciones: { validators: [...] }
      pregunta: this.fb.control<string>(
        row?.pregunta ?? '',
        { validators: [ Validators.maxLength(300), this.requiredIfRowsExistValidator(() => this.faPreguntas) ] }
      ),

      calificacion: this.fb.control<number | null>(
        row?.calificacion ?? null,
        { validators: [ this.requiredIfRowsExistValidator(() => this.faPreguntas) ] }
      ),

      deteccionTecnica: this.fb.control<DeteccionTecnicaKey | null>(
        row?.deteccionTecnica ?? null,
        { validators: [ this.requiredIfRowsExistValidator(() => this.faPreguntas) ] }
      ),
    });
  }

  private nuevaFilaResultadoPsicotecnico(row?: Partial<ResultadoPsicotecnicoRow>) {
    return this.fb.group({
      id: this.fb.control<number | null>(row?.id ?? null),
      prueba: this.fb.control<PruebaKey | null>(row?.prueba ?? null, [Validators.required]),
    });
  }

  // Validator condicional: si el array tiene elementos, el campo es requerido
  private requiredIfRowsExistValidator = (faProvider: () => FormArray<FormGroup>) => {
    return (ctrl: AbstractControl) => {
      const fa = faProvider();
      if (fa.length > 0 && (ctrl.value === null || ctrl.value === undefined || ctrl.value === '')) {
        return { requiredWhenRows: true };
      }
      return null;
    };
  };

  // Acciones filas Resultados de Preguntas
  public agregarFilaPregunta() {
    this.faPreguntas.push(this.nuevaFilaResultadoPregunta());
  }

  /**
   * Elimina una fila de resultados de preguntas.
   * @param ix Índice de la fila a eliminar.
   */
  public eliminarFilaPregunta(ix: number) {
    const idPregunta = this.faPreguntas.at(ix).get('id')?.value as number | null;
    if (idPregunta && this.idPruebaPsicotecnica()) {
      this.pruebaPsicotecnicaService.deleteResultadoPregunta(idPregunta)
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        if (result) {
          this.faPreguntas.removeAt(ix);
          this.toastService.show('Fila de resultado pregunta eliminada', 'success');
        } else {
          console.error('Error al eliminar fila resultado pregunta');
          this.toastService.show('Error al eliminar fila de resultado pregunta', 'error');
        }
      });
    } else {
      this.faPreguntas.removeAt(ix);
    }
  }

  // Acciones filas Resultado Psicotécnico (siempre debe existir al menos 1)
  public agregarFilaPsicotecnico() {
    this.faPsicotecnicos.push(this.nuevaFilaResultadoPsicotecnico());
  }

  /**
   * Elimina una fila de resultados psicotécnicos.
   * @param ix Índice de la fila a eliminar.
   */
  public eliminarFilaPsicotecnico(ix: number) {
    if (this.faPsicotecnicos.length <= 1) {
      // debe quedar al menos 1
      this.faPsicotecnicos.at(ix).markAsTouched();
      return;
    }
    const idPrueba = this.faPsicotecnicos.at(ix).get('id')?.value as number | null;
    if (idPrueba && this.idPruebaPsicotecnica()) {
      this.pruebaPsicotecnicaService.deleteResultadoPsicotecnico(idPrueba)
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        if (result) {
          this.faPsicotecnicos.removeAt(ix);
          this.toastService.show('Fila de resultado psicotécnico eliminada', 'success');
        } else {
          console.error('Error al eliminar fila resultado psicotécnico');
          this.toastService.show('Error al eliminar fila de resultado psicotécnico', 'error');
        }
      });
    } else {
      this.faPsicotecnicos.removeAt(ix);
    }
  }


  // Handlers de archivo (sólo relevantes en INSERT; en UPDATE se usan botones específicos)
  public onArchivoFactores(e: Event) {
    const f = (e.target as HTMLInputElement).files?.[0] || null;
    this.archivoFactores = f;
  }

  public onArchivoEscenarios(e: Event) {
    const f = (e.target as HTMLInputElement).files?.[0] || null;
    this.archivoEscenarios = f;
  }

  // Guardar
  public guardar() {
    this.form.markAllAsTouched();
    if (!this.form.valid) return;

    const dto = this.form.value as unknown as PruebaPsicotecnicaDTO;
    // Normaliza DTO
    dto.idPruebaPsicotecnica = this.idPruebaPsicotecnica() ?? null;
    dto.resultadosPreguntas = (this.faPreguntas.value as any[]) as ResultadoPreguntaRow[];
    dto.resultadosPsicotecnicos = (this.faPsicotecnicos.value as any[]) as ResultadoPsicotecnicoRow[];
    // Reglas:
    // - INSERT: textos + imágenes juntas.
    // - UPDATE: sólo textos aquí; imágenes se actualizan individualmente.
    this.guardando.set(true);
    if (!this.idPruebaPsicotecnica()) {
      this.pruebaPsicotecnicaService.save(
        this.idCapturaCedula, 
        dto, { 
          factores: this.archivoFactores!, 
          escenarios: this.archivoEscenarios! 
        })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
          next: (response) => {
            this.patchFromDto(response);
            this.guardando.set(false);
            this.toastService.show('Prueba Psicotécnica guardada', 'success');
          }, error: (err) => {
            this.guardando.set(false);
            this.toastService.show('Error al guardar Prueba Psicotécnica', 'error');
          }
        })
    } else {
      this.pruebaPsicotecnicaService.updateTextos(this.idPruebaPsicotecnica(), dto)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            this.guardando.set(false);
            this.patchFromDto(response);
            this.toastService.show('Prueba Psicotécnica actualizada', 'success');
          },
          error: () => {
            this.guardando.set(false);
            this.toastService.show('Error al actualizar Prueba Psicotécnica', 'error');
          }
        });
    }
  }

  // Actualizar imágenes individualmente (sólo UPDATE)
  public actualizarImagenFactores() {
    let ctrl = this.form.get('imagenes.factoresInterpretacion.idDocumento');
    const idDocumento = ctrl?.value as number | null;
    let file = this.archivoFactores;
    // Lógica para manejar la actualización de la imagen de factores
    this.doUpdateImageCommon(idDocumento, file);
  }

  // Actualizar imagen de escenarios
  public actualizarImagenEscenarios() {
    const ctrl = this.form.get('imagenes.escenariosIntegridad.idDocumento');
    const idDocumento = ctrl?.value as number | null;
    const file = this.archivoEscenarios;
    // Lógica para manejar la actualización de la imagen de escenarios
    this.doUpdateImageCommon(idDocumento, file);
  }

  // Servicio para actualizar imágenes
  private doUpdateImageCommon(idDocumento: number | null, file: File | null) {
    if (!idDocumento || !file) {
      console.warn('Falta ID de documento o archivo');
      this.toastService.show('Falta ID de documento o archivo', 'warning');
      return;
    }
    // send file
    this.gestorDocumentoService
      .doActualizarDocumento(idDocumento, file)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (resp) => {
          this.toastService.show('Archivo actualizado', 'success');
          this.archivoFactores = null; // opcional: limpiar selección
        },
        error: (err) => {
          console.error('Error al actualizar el archivo:', err);
          this.toastService.show('Error al actualizar el archivo', 'error');
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.pruebaStore.clear();
  }


}
