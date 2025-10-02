import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { EvaluacionResultadosService } from '../evaluaciones/service/evaluacion-resultados.service';
import { forkJoin, filter, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { CapturaCedulaDetalleRecord, IDatosEvaluacionResultados } from '../evaluaciones/pruebas/evaluacion-resultados/models/evaluacion-resultados.model';
import { CommonModule } from '@angular/common';
import { NotificacionComponent } from '../commons/notificacion/notificacion.component';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { AmPmPipe } from '../pipes/ampm.pipe';
import { ActivatedRoute } from '@angular/router';
import { FaseTurnadaService } from './service/fase-turnada.service';
import { FaseTurnadaForm } from './models/fase-turnada-model';
import { CapturaCedulaService } from '../evaluaciones/pruebas/evaluacion-resultados/services/captura-cedula.service';
import { TipoFaseTurnadoEnum } from '../commons/enums/tipo-fase-turnado.enum';
import dayjs from 'dayjs';
import { NotificacionService } from '../commons/notificacion/notificacion.service';
import { ModalEvaluadorFaseComponent } from './modal/modal-evaluador-fase/modal-evaluador-fase.component';

@Component({
  selector: 'app-turnado-fase',
  imports: [
    CommonModule,
    NotificacionComponent,
    FormsModule,
    NgxPaginationModule,
    AmPmPipe,
    NotificacionComponent,
    ModalEvaluadorFaseComponent
  ],
  templateUrl: './turnado-fase.component.html',
  styleUrl: './turnado-fase.component.css'
})
export class TurnadoFaseComponent implements OnInit, OnDestroy {

  private evaluacionResultadosService: EvaluacionResultadosService = inject(EvaluacionResultadosService);
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;
  private destroy$ = new Subject<void>();

  public selectedIds = new Set<number>();

  // Filtros
  public filtroRFC: string = '';
  public filtroNombre: string = '';
  public filtroFechaEvaluacion: Date | null = null;
  public mostrarModal = false;

  public cedulasToProgramar: CapturaCedulaDetalleRecord[] = [];

  // paginado config.
  public page: number = 1;
  public pageSize: number = 100;
  public tipoTurnado: string = '';
  private tipoFaseTurnado: TipoFaseTurnadoEnum | null = null;

  public evaluadores: FaseTurnadaForm[] = [];

  constructor(
    private route: ActivatedRoute,
    private faseTurnadaService: FaseTurnadaService,
    private capturaCedulaService: CapturaCedulaService,
    private toastService: NotificacionService
  ) { }

  ngOnInit(): void {
    this.tipoTurnado = this.route.snapshot.data['origen'];
    this.tipoFaseTurnado = this.tipoTurnado === 'revision' 
                ? TipoFaseTurnadoEnum.REVISION_EVALUACION 
                : TipoFaseTurnadoEnum.SUPERVICION_EVALUACION
    this.initializeData();
  }

  /* Inicializa los datos necesarios para el componente */
  private initializeData(): void {
    // Limpiar datos previos
    this.clearData();
    
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$
      .pipe(
        takeUntil(this.destroy$),
        filter(datos => this.isValidData(datos)),
        tap(datos => this.datosEvaluacionResultados = datos),
        switchMap(datos => this.loadParallelData(datos))
      )
      .subscribe({
        next: ({ evaluadores, cedulas }) => {
          this.evaluadores = evaluadores;
          this.cedulasToProgramar = cedulas;
        },
        error: error => {
          console.error('Error al obtener datos:', error);
          this.toastService.show('Error al cargar datos iniciales', 'error');
        }
      });
  }

  /** Verifica si los datos de evaluación son válidos */
  private isValidData(datos: IDatosEvaluacionResultados | null): boolean {
    return datos !== null && 
          datos.idTipoPrueba > 0 && 
          this.tipoFaseTurnado !== null;
  }

  /** Carga los datos paralelamente */
  private loadParallelData(datos: IDatosEvaluacionResultados | null) {
    return forkJoin({
      evaluadores: this.faseTurnadaService.getEvaluadoresPorTipoYPrueba(
        this.tipoTurnado, 
        datos?.idTipoPrueba || 0
      ),
      cedulas: this.capturaCedulaService.getCapturaCedulaDetallePorRevisor(
        this.datosEvaluacionResultados?.idTipoPrueba || 0,
        this.tipoFaseTurnado
      )
    });
  }

  /** Recarga la tabla de cédulas */
  private reloadTable(): void {
    // Validar que tenemos los datos necesarios
    if (!this.isValidDataForReload()) {
      this.toastService.show('No hay datos válidos para recargar', 'warning');
      return;
    }

    // Limpiar datos previos
    this.cedulasToProgramar = [];
    
    this.capturaCedulaService.getCapturaCedulaDetallePorRevisor(
      this.datosEvaluacionResultados?.idTipoPrueba || 0,
      this.tipoFaseTurnado
    )
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (cedulas) => {
        this.cedulasToProgramar = cedulas;
      },
      error: (error) => {
        console.error('Error al recargar cédulas:', error);
        this.toastService.show('Error al recargar cédulas', 'error');
      }
    });
  }

  /** Verifica si los datos son válidos para recargar la tabla */
  private isValidDataForReload(): boolean {
    return this.datosEvaluacionResultados?.idTipoPrueba !== undefined &&
          this.datosEvaluacionResultados.idTipoPrueba > 0 &&
          this.tipoFaseTurnado !== null;
  }

  /** Limpia los datos del componente */
  private clearData(): void {
    this.evaluadores = [];
    this.cedulasToProgramar = [];
    this.selectedIds.clear();
  }

  /** Cierra el modal de asignación de evaluador */
  public cerrarModal() {
    this.mostrarModal = false;
  }

  /** Asigna un evaluador a las cédulas seleccionadas */
  public asignaEvaluadorPrueba(evaluador: FaseTurnadaForm): void {
    // Aquí puedes implementar la lógica para asignar el evaluador a las cédulas seleccionadas
    console.log('Asignando evaluador:', evaluador);
    const usuariasignadorEvaluador: any = {
      evaluador: {
        value: evaluador.id,
        label: evaluador.nombreCompleto
      },
      idsFaseEvaluacion: Array.from(this.selectedIds),
      tipoFaseTurnado: this.tipoFaseTurnado
    };
    console.log('Datos a enviar:', usuariasignadorEvaluador);

    this.faseTurnadaService.doAsignaEvaluadorPrueba(usuariasignadorEvaluador).
    pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (alertas) => {
        console.log('Asignación exitosa:', alertas);
        this.toastService.show('Operación exitosa!', 'success');
        this.reloadTable();
      },
      error: (err) => this.handleError('Alertas de riesgo', err)
    });
  }

  /** Maneja errores de la API */
  private handleError(tipo: string, error: any): void {
    console.error(`Error al cargar ${tipo}:`, error);
    this.toastService.show(`Error al cargar ${tipo}`, 'error');
  }

  /** Limpia los datos y cierra el modal al destruir el componente */
  ngOnDestroy(): void {
    this.clearData();
    this.destroy$.next();
    this.destroy$.complete();
  }

  /** true cuando todas las filas visibles están marcadas */
  get allChecked(): boolean {
    const visibles = this.listaVisibleIds();
    return visibles.length > 0 && visibles.every(id => this.selectedIds.has(id));
  }

  /** Filtra las cédulas según los criterios de búsqueda */
  get pruebasEvaluacionFiltradas(): CapturaCedulaDetalleRecord[] {
    return this.cedulasToProgramar.filter(prueba => {
      const nombreCompleto = `${prueba.nombre} ${prueba.apellidoPaterno} ${prueba.apellidoMaterno}`.toLowerCase();
      const filtroFechaEvaluacion = prueba.fechaEvaluacion ? dayjs(prueba.fechaEvaluacion).format('DD/MM/YYYY') : '';
      
      return (
        nombreCompleto.includes(this.filtroNombre.toLowerCase()) &&
        prueba.rfc?.toLowerCase().includes(this.filtroRFC.toLowerCase()) &&
        (
          this.filtroFechaEvaluacion === null ||
          filtroFechaEvaluacion === dayjs(this.filtroFechaEvaluacion).format('DD/MM/YYYY')
        )
      );
    });
  }

  /** Asigna un evaluador a las cédulas seleccionadas */
  public doAsignaEvaluador() {
    this.abrirModal();
  }

  /** Abre el modal de asignación de evaluador */
  public abrirModal() {
    if (this.selectedIds.size === 0) {
      this.toastService.show('Para poder Asignar Evaluador deberá de seleccionar al menos un servidor público', 'error');
    } else {
      this.mostrarModal = true;
    }
  }

  /** marcar / desmarcar un checkbox de fila */
  public toggle(id: number, ev: Event): void {
    const checked = (ev.target as HTMLInputElement).checked;
    checked ? this.selectedIds.add(id) : this.selectedIds.delete(id);
  }

  /** saber si una fila está marcada */
  public isSelected(id: number): boolean {
    return this.selectedIds.has(id);
  }

  /** trackBy para mejorar rendimiento */
  public trackById(_: number, item: CapturaCedulaDetalleRecord): number {
    return item.idCapturaCedula;
  }

  /** IDs de la página actual (útil para “select all”) */
  private listaVisibleIds(): number[] {
    const start = (this.page - 1) * this.pageSize;
    return this.cedulasToProgramar
      .slice(start, start + this.pageSize)
      .map(e => e.idCapturaCedula);
  }

  /** marcar / desmarcar todos los visibles */
  public toggleAll(ev: Event): void {
    const checked = (ev.target as HTMLInputElement).checked;
    this.listaVisibleIds().forEach(id =>
      checked ? this.selectedIds.add(id) : this.selectedIds.delete(id)
    );
  }

}
