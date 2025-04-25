import { FaseEvaluacionService } from '../../../service/fase-evaluacion.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { AsignarEvaluadorComponent } from '../modals/asignar-evaluador/asignar-evaluador.component';
import { TurnadoShareDataService } from '../turnado.share.data.service';
import { IAsignadorEvaluador, ISolicitudEvaluacion, ISolicitudFaseEvaluacion } from '../../../../solicitudEvaluacion/solicitud-evaluacion.model';
import { ComboModel } from '../../../../commons/models/combo.model';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { AmPmPipe } from '../../../../pipes/ampm.pipe';
import { saveAs } from 'file-saver';
import { EstatusPruebaEvaluacion } from '../../../../commons/enums/estatus.prueba-evaluacion.enum';

@Component({
  selector: 'app-por-turnar',
  imports: [CommonModule, FormsModule, NgxPaginationModule, AsignarEvaluadorComponent,
    NotificacionComponent, AmPmPipe],
  templateUrl: './por-turnar.component.html',
  styleUrl: './por-turnar.component.css'
})
export class PorTurnarComponent {

  public selectedIds = new Set<number>();

  // Filtros
  public filtroRFC: string = '';
  public filtroNombre: string = '';
  public filtroFechaEvaluacion: Date | null = null;
  public mostrarModal = false;

  public lstPruebasEvaluacion: ISolicitudFaseEvaluacion[] = [];
  public page: number = 1;
  public pageSize: number = 10;

  public evaluacion: string | null = '';

  constructor(private turnadoShareDataService: TurnadoShareDataService,
    private faseEvaluacionService: FaseEvaluacionService,
    private toastService: NotificacionService
  ) {
    this.evaluacion = this.turnadoShareDataService.prueba;
    this.recargarDatos();
  }

  public recargarDatos() {
    if (this.evaluacion) {
      this.faseEvaluacionService.getByEstatusFaseEvaluacion(
        EstatusPruebaEvaluacion.POR_TURNAR, this.evaluacion.toUpperCase()).subscribe({
        next: (result) => {
          this.lstPruebasEvaluacion = result;
        },
        error: (e: any) => {
          if (e.error && e.error.message) {
            this.toastService.show(e.error.message, 'error');
          } else {
            this.toastService.show("Error al asignar el evaluador", 'error');
          }
        }
      });
    }
  }

  public exportarExcel() {
    if (this.evaluacion) {
      this.faseEvaluacionService.getByEstatusFaseEvaluacionCsv(
        EstatusPruebaEvaluacion.POR_TURNAR, this.evaluacion.toUpperCase()).subscribe(
          blob => saveAs(blob, 'evaluaciones.csv'));
    }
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

  public recibirDatos(evaluador: ComboModel) {
    const usuariasignadorEvaluador: IAsignadorEvaluador = {
      evaluador: evaluador,
      lstIdsFaseEvaluacion: Array.from(this.selectedIds)
    };

    this.faseEvaluacionService.postAsignarEvaluador(usuariasignadorEvaluador).subscribe({
      next: (result) => {
        this.toastService.show('Operación exitosa!', 'success');
        this.recargarDatos();
        this.faseEvaluacionService.notificarCambioCifras(true);
      },
      error: (e: any) => {
        if (e.error && e.error.message) {
          this.toastService.show(e.error.message, 'error');
        } else {
          this.toastService.show("Error al asignar el evaluador", 'error');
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
      .map(e => e.id);
  }

  /** trackBy para mejorar rendimiento */
  public trackById(_: number, item: ISolicitudFaseEvaluacion): number {
    return item.id;
  }

  get pruebasEvaluacionFiltradas(): ISolicitudFaseEvaluacion[] {
    return this.lstPruebasEvaluacion
      .filter(e => this.filtroRFC === '' || e.rfc.includes(this.filtroRFC))
      .filter(e => this.filtroNombre === '' || e.nombre.includes(this.filtroNombre))
      .filter(e => this.filtroFechaEvaluacion === null || e.fechaEvaluacion == this.filtroFechaEvaluacion);
  }

}
