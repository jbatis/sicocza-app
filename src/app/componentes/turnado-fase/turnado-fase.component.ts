import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { EvaluacionResultadosService } from '../evaluaciones/service/evaluacion-resultados.service';
import { Subject, takeUntil } from 'rxjs';
import { IDatosEvaluacionResultados } from '../evaluaciones/pruebas/evaluacion-resultados/models/evaluacion-resultados.model';
import { CommonModule } from '@angular/common';
import { NotificacionComponent } from '../commons/notificacion/notificacion.component';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { AmPmPipe } from '../pipes/ampm.pipe';
import { IBaseCedula } from './models/captura-cedula-models';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-turnado-fase',
  imports: [
    CommonModule,
    NotificacionComponent,
    FormsModule,
    NgxPaginationModule,
    AmPmPipe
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

  // paginado config.
  public page: number = 1;
  public pageSize: number = 10;

  public cedulasToProgramar: IBaseCedula[] = [];
  public tipoTurnado: string = '';

  constructor(
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.tipoTurnado = this.route.snapshot.data['origen'];
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$
    .pipe(takeUntil(this.destroy$))
    .subscribe(
      datos => {
        if (datos) { 
          this.datosEvaluacionResultados = datos;
        }
      }
    );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /** true cuando todas las filas visibles están marcadas */
  get allChecked(): boolean {
    const visibles = this.listaVisibleIds();
    return visibles.length > 0 && visibles.every(id => this.selectedIds.has(id));
  }

  get pruebasEvaluacionFiltradas(): IBaseCedula[] {
    return this.cedulasToProgramar.filter(prueba => {
      const nombreCompleto = `${prueba.nombres} ${prueba.apellidoPaterno} ${prueba.apellidoMaterno}`.toLowerCase();
      return (
        nombreCompleto.includes(this.filtroNombre.toLowerCase()) &&
        prueba.rfc?.toLowerCase().includes(this.filtroRFC.toLowerCase()) &&
        this.filtroFechaEvaluacion === null || prueba.fechaEvaluacion == this.filtroFechaEvaluacion
      );
    });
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
  public trackById(_: number, item: IBaseCedula): number {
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
