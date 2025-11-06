import { CommonModule, formatDate } from '@angular/common';
import { Component, DestroyRef, EventEmitter, Input, OnInit, Output, ViewChild, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IntegracionDetalleService } from '../../../service/integracion.detalle.service';
import { DatosPruebasEvaluadoDTO } from '../../../models/integracion-detalle.model';
import { DataidIntegracionCedulaCommon, EstatusCedulaIntegracion, FilaEvaluacion, RolUsuario } from '../../../models/cedula-integracion.model';
import { CedulaIntegracionService } from '../../../service/cedula-integracion.service';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { ConfirmacionComponent } from '../../../../commons/confirmacion/confirmacion.component';
import { timer } from 'rxjs';
import { ConfirmaReaperturaCedulaComponent } from './confirma-reapertura-cedula/confirma-reapertura-cedula.component';
import { ReplaceUnderscorePipe } from '../../../../pipes/replace-underscore.pipe';

@Component({
  selector: 'app-resumen-resultado-evaluaciones',
  imports: [
    CommonModule,
    NotificacionComponent,
    ConfirmacionComponent,
    ConfirmaReaperturaCedulaComponent,
    ReplaceUnderscorePipe
  ],
  templateUrl: './resumen-resultado-evaluaciones.component.html',
  styleUrl: './resumen-resultado-evaluaciones.component.css'
})
export class ResumenResultadoEvaluacionesComponent implements OnInit {

  private cedulaIntegracionService = inject(CedulaIntegracionService);
  private readonly integracionDetalleService = inject(IntegracionDetalleService);
  private readonly destroyRef = inject(DestroyRef);
  public toastService: NotificacionService = inject(NotificacionService);
  public dataidIntegracion: DataidIntegracionCedulaCommon | null = null;
  private readonly rolesPermitidos: RolUsuario[] = [
    'SUPERVISOR_INTEGRACION',
    'AUTORIZADOR_INTEGRACION',
    'VALIDADOR_PROCESO'
  ];

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  /**
   * Estatus global de la Cédula de Integración de Resultados.
   * La columna “Aperturar Cédula” se muestra sólo cuando este estatus === 'REVISION'.
   */
  public estatusIntegracion: EstatusCedulaIntegracion | null = null;

  // Controla la visibilidad del modal de confirmación de reapertura
  public modalOpen = false;

  /**
   * Roles del usuario autenticado (controla habilitación del botón “Aperturar Cédula”).
   * Autorizados: SUPERVISOR_INTEGRACION, AUTORIZADOR_INTEGRACION, VALIDADOR_PROCESO
   */
  @Input() rolesUsuario: RolUsuario[] = [];

  @Input({ required: true }) set idSolicitudEvaluacion(value: number | null) {
    this._idSolicitudEvaluacion = value;
    if (!this.inicializado) {
      return;
    }
    if (value === null || value === undefined) {
      this.filas.set([]);
      return;
    }
    this.cargarResultadosEvaluaciones(value);
  }

  @Output()
  public emitRegresaEvent: EventEmitter<void> = new EventEmitter<void>();

  private _idSolicitudEvaluacion: number | null = null;
  private inicializado = false;

  // 5 filas de la tabla
  readonly filas = signal<FilaEvaluacion[]>([]);
  readonly filasSeleccionadas = signal<Set<number>>(new Set());

  // Computed: ¿mostrar columna Aperturar?
  readonly mostrarAperturar = computed(() => 
    this.estatusIntegracion === EstatusCedulaIntegracion.CEDULA_ELABORACION ||
    this.estatusIntegracion === EstatusCedulaIntegracion.CEDULA_REVISION || 
    this.estatusIntegracion === EstatusCedulaIntegracion.CEDULA_AUTORIZACION ||
    this.estatusIntegracion === EstatusCedulaIntegracion.CEDULA_VALIDACION
  );
  readonly haySeleccion = computed(() => this.filasSeleccionadas().size > 0);

  constructor() {}

  ngOnInit(): void {
    this.inicializado = true;
    if (this._idSolicitudEvaluacion !== null && this._idSolicitudEvaluacion !== undefined) {
      this.cargarResultadosEvaluaciones(this._idSolicitudEvaluacion);
    }
    // Suscripción a datos de integración
    this.cedulaIntegracionService.dataidIntegracion$
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(item => {
          this.dataidIntegracion = item;
          this.estatusIntegracion = item?.estatusCedulaIntegracion ?? null;
          if (!this.mostrarAperturar()) {
            this.filasSeleccionadas.set(new Set());
          }
        });
  }

  onDescargarCedula(fila: FilaEvaluacion) {
    if (!fila.urlCedula) return;
    // descarga simple (puedes cambiar por window.open si gustas)
    const a = document.createElement('a');
    a.href = fila.urlCedula;
    a.target = '_blank';
    a.rel = 'noopener';
    a.click();
  }

  onToggleSeleccionFila(fila: FilaEvaluacion, seleccionado: boolean): void {
    const id = fila.idCapturaCedula;
    if (!id) {
      return;
    }
    if (!this.tienePermisoApertura()) {
      this.toastService.show('No cuentas con permisos para aperturar la cédula.', 'warning');
      return;
    }
    const seleccionActual = new Set(this.filasSeleccionadas());
    if (seleccionado) {
      seleccionActual.add(id);
    } else {
      seleccionActual.delete(id);
    }
    this.filasSeleccionadas.set(seleccionActual);
  }

  async onAperturarCedulasSeleccionadas() {
    if (!this.haySeleccion()) {
      return;
    }
    if (!this.tienePermisoApertura()) {
      this.toastService.show('No cuentas con permisos para aperturar la cédula.', 'warning');
      return;
    }
    const confirmed = await this.confirmDialog.confirm('¿Estás seguro de que deseas aperturar las cédulas seleccionadas?');
    if (!confirmed) {
      return;
    }
    if (!this.dataidIntegracion) {
      this.toastService.show('No se cuenta con la información de la cédula de integración.', 'error');
      return;
    }
    // Abrir modal de confirmación de reapertura
    this.openConfirm();
  }

  public onRegresar(): void {
      this.emitRegresaEvent.emit();
  }

  estaFilaSeleccionada(fila: FilaEvaluacion): boolean {
    const id = fila.idCapturaCedula;
    if (!id) {
      return false;
    }
    return this.filasSeleccionadas().has(id);
  }

  // Helper para deshabilitar botón de Aperturar por fila (p.ej. sólo si no está CONCLUIDA o si está bloqueada)
  botonAperturarDeshabilitado(fila: FilaEvaluacion): boolean {
    if (!this.mostrarAperturar()) {
      return true;
    }
    if (!fila.idCapturaCedula) {
      return true;
    }
    return !this.tienePermisoApertura();
  }

  private cargarResultadosEvaluaciones(idIntegracionCedula: number): void {
    this.integracionDetalleService.getDatosPruebasEvaluado(idIntegracionCedula)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (datos) => this.filas.set(datos.map(item => this.mapearFila(item))),
        error: (error) => {
          console.error('No fue posible recuperar las pruebas del evaluado', error);
          this.filas.set([]);
        }
      });
  }

  private mapearFila(dto: DatosPruebasEvaluadoDTO): FilaEvaluacion {
    const asistencia = this.normalizarAsistencia(dto.asistencia);
    const riesgo = this.normalizarRiesgo(dto.riesgo);
    const estatus = this.normalizarEstatus(dto.estatusCedula);
    return {
      idCapturaCedula: dto.idCapturaCedula ?? undefined,
      evaluacion: this.normalizarEvaluacion(dto.evaluacion),
      fechaEvaluacion: this.formatearFecha(dto.fechaEvaluacion),
      asistencia,
      fechaCierreCedula: this.formatearFecha(dto.fechaCierreCedula),
      riesgo,
      evaluador: dto.nombreEvaluador ?? '—',
      estatus,
      urlCedula: undefined
    };
  }

  private formatearFecha(valor: string | null): string {
    if (!valor) {
      return '—';
    }

    try {
      return formatDate(valor, 'dd/MM/yyyy', 'es-MX');
    } catch (_) {
      return valor;
    }
  }

  private normalizarAsistencia(valor: string | null): 'Asistencia' | 'Inasistencia' | 'Pendiente' | any {
    if (!valor) return '—' as any;
    const normalizado = valor.toUpperCase();
    if (normalizado === 'ASISTENCIA') return 'Asistencia';
    if (normalizado === 'INASISTENCIA') return 'Inasistencia';
    if (normalizado == 'PENDIENTE') return 'Pendiente' as any;
    return valor as any;
  }

  private normalizarRiesgo(valor: string | null): 'Bajo' | 'Medio' | 'Alto' | any {
    if (!valor) return '—' as any;
    const normalizado = valor.charAt(0).toUpperCase() + valor.slice(1).toLowerCase();
    if (normalizado === 'Bajo' || normalizado === 'Medio' || normalizado === 'Alto') {
      return normalizado;
    }
    return valor as any;
  }

  private normalizarEstatus(valor: string | null): FilaEvaluacion['estatus'] {
    if (!valor) return 'SIN_CAPTURA';
    const normalizado = valor.toUpperCase();
    const estatusValidos: FilaEvaluacion['estatus'][] = [
      'SIN_CAPTURA',
      'CAPTURA',
      'REVISION',
      'AUTORIZACION',
      'VALIDACION',
      'CONCLUIDA'
    ];
    const encontrado = estatusValidos.find(e => e === normalizado);
    return encontrado ?? 'SIN_CAPTURA';
  }

  private normalizarEvaluacion(valor: string | null): FilaEvaluacion['evaluacion'] {
    if (!valor) return 'Psicológica'; // valor por defecto
    const normalizado = valor.trim();
    const evaluacionesValidas: FilaEvaluacion['evaluacion'][] = [
      'Psicotécnica',
      'Psicológica',
      'Socioeconómica',
      'Toxicológica',
      'Médica'
    ];
    const criterio = this.simplificarTexto(normalizado);
    const encontrada = evaluacionesValidas.find(evaluacion => this.simplificarTexto(evaluacion) === criterio);
    return encontrada ?? (normalizado as FilaEvaluacion['evaluacion']);
  }

  private simplificarTexto(valor: string): string {
    return valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  openConfirm(): void {
    this.modalOpen = true;
  }

  onModalCancel(): void {
    this.modalOpen = false;
  }

  onModalConfirm(motivo: string): void {
    this.modalOpen = false;
    // Aquí llamas tu servicio para crear el motivo e iniciar la reapertura:
    // this.motivoService.crear({ idIntegracionCedula, curpSolicita, motivo }).subscribe(...)
    // this.onAperturarCedulasSeleccionadas(motivo);
    console.log('Motivo confirmado:', motivo);
    if (!this.dataidIntegracion) {
      this.toastService.show('No se cuenta con la información de la cédula de integración.', 'error');
      return;
    }
    const ids = Array.from(this.filasSeleccionadas());
    // Llamada al servicio para aperturar cédulas
    this.cedulaIntegracionService.aperturarCedulas(this.dataidIntegracion, ids, motivo)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.toastService.show('Se realizó con éxito la apertura de las cédulas seleccionadas.', 'success');
          this.filasSeleccionadas.set(new Set());
          timer(1000).subscribe(() => {
            this.onRegresar();
          });
        },
        error: (error) => {
          console.error('No fue posible solicitar la apertura de las cédulas.', error);
          this.toastService.show('No fue posible solicitar la apertura de las cédulas seleccionadas.', 'error');
        }
      });

  }

  private tienePermisoApertura(): boolean {
    return this.rolesUsuario.some(rol => this.rolesPermitidos.includes(rol));
  }
}
