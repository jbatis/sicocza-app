import { FaseEvaluacionService } from '../../../service/fase-evaluacion.service';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { AsignarEvaluadorComponent } from '../modals/asignar-evaluador/asignar-evaluador.component';
import { TurnadoShareDataService } from '../turnado.share.data.service';
import { ComboModel } from '../../../../commons/models/combo.model';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { AmPmPipe } from '../../../../pipes/ampm.pipe';
import { IAsignadorEvaluador, ISolicitudFaseEvaluacion } from '../../../evaluaciones.models';
import dayjs from 'dayjs';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-por-turnar',
  imports: [CommonModule, FormsModule, NgxPaginationModule, AsignarEvaluadorComponent,
    NotificacionComponent, AmPmPipe],
  templateUrl: './por-turnar.component.html',
  styleUrl: './por-turnar.component.css'
})
export class PorTurnarComponent implements OnInit, OnDestroy {

  public selectedIds = new Set<number>();

  // Filtros
  public filtroRFC: string = '';
  public filtroNombre: string = '';
  public filtroFechaEvaluacion: Date | null = null;
  public mostrarModal = false;

  public lstPruebasEvaluacion: ISolicitudFaseEvaluacion[] = [];
  public page: number = 1;
  public pageSize: number = 100;

  public evaluacion: string | null = '';

  private turnadoEvaluacionesSubscription!: Subscription;

  constructor(
    private turnadoShareDataService: TurnadoShareDataService,
    private faseEvaluacionService: FaseEvaluacionService,
    private toastService: NotificacionService) {
  }

  ngOnInit() {
    this.evaluacion = this.turnadoShareDataService.prueba;
    this.turnadoEvaluacionesSubscription = this.faseEvaluacionService.distribucionPruebasTurnadas$
      .subscribe(item => {
        this.lstPruebasEvaluacion = item.pruebasEvaluacionPendientes ?? [];
      })
  }

  public exportarExcel() {
    /* if (this.evaluacion) {
      this.faseEvaluacionService.getByEstatusFaseEvaluacionCsv(
        EstatusPruebaEvaluacion.POR_TURNAR, this.evaluacion.toUpperCase()).subscribe(
          blob => saveAs(blob, 'evaluaciones.csv'));
    } */
  }

  public doAsignaEvaluador() {
    this.abrirModal();
  }

  public abrirModal() {
    if (this.selectedIds.size === 0) {
      this.toastService.show('Para poder Asignar Evaluador deberá de seleccionar al menos un servidor público', 'error');
    } else {
      this.mostrarModal = true;
    }
  }

  public cerrarModal() {
    this.mostrarModal = false;
  }

  /** Asignar evaluador a las solicitudes seleccionadas */
  public asignaEvaluadorPrueba(evaluador: ComboModel) {
    const usuariasignadorEvaluador: IAsignadorEvaluador = {
      evaluador: evaluador,
      idsFaseEvaluacion: Array.from(this.selectedIds)
    };
    this.faseEvaluacionService.doAsignaEvaluadorPrueba(usuariasignadorEvaluador).subscribe({
      next: (result) => {
        this.toastService.show('Operación exitosa!', 'success');
        this.faseEvaluacionService.notificarCambioCifras(true);
      },
      error: (e: any) => {
        if (e.error && e.error.message) {
          this.toastService.show(e.error.message, 'error');
        } else {
          this.toastService.show('Error al asignar el evaluador', 'error');
        }
      }
    });
  }


  /** true cuando todas las filas visibles están marcadas */
  get allChecked(): boolean {
    const visibles = this.listaVisibleIds();
    return visibles.length > 0 && visibles.every(id => this.selectedIds.has(id));
  }

  /** marcar / desmarcar un checkbox de fila */
  public toggle(id: number, ev: Event): void {
    const checked = (ev.target as HTMLInputElement).checked;
    checked ? this.selectedIds.add(id) : this.selectedIds.delete(id);
  }

  /** marcar / desmarcar todos los visibles */
  public toggleAll(ev: Event): void {
    const checked = (ev.target as HTMLInputElement).checked;
    this.listaVisibleIds().forEach(id =>
      checked ? this.selectedIds.add(id) : this.selectedIds.delete(id)
    );
  }

  /** saber si una fila está marcada */
  public isSelected(id: number): boolean {
    return this.selectedIds.has(id);
  }

  /** IDs de la página actual (útil para “select all”) */
  private listaVisibleIds(): number[] {
    const start = (this.page - 1) * this.pageSize;
    return this.lstPruebasEvaluacion
      .slice(start, start + this.pageSize)
      .map(e => e.idFaseEvaluacion);
  }

  /** trackBy para mejorar rendimiento */
  public trackById(_: number, item: ISolicitudFaseEvaluacion): number {
    return item.idFaseEvaluacion;
  }

  get pruebasEvaluacionFiltradas(): ISolicitudFaseEvaluacion[] {
    return this.lstPruebasEvaluacion.filter(prueba => {
      const nombreCompleto = `${prueba.nombres} ${prueba.apellidoPaterno} ${prueba.apellidoMaterno}`.toLowerCase();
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

  ngOnDestroy(): void {
    if (this.turnadoEvaluacionesSubscription) {
      this.turnadoEvaluacionesSubscription.unsubscribe();
    }
  }

}
