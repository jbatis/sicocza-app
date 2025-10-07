import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { Subscription } from 'rxjs';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { ComboModel } from '../../../commons/models/combo.model';
import { TurnadoIvestigadorService } from '../../service/turnado-ivestigador.service';
import { IAsignadorInvestigador, IServidorPublicoTurnadoToInvestigador } from '../../turnado-investigador-model';
import { AsignarInvestigadorComponent } from '../asignar-investigador/asignar-investigador.component';

@Component({
  selector: 'app-por-turnar-investigador',
  imports: [CommonModule, FormsModule, NgxPaginationModule, NotificacionComponent, AsignarInvestigadorComponent],
  templateUrl: './por-turnar-investigador.component.html',
  styleUrl: './por-turnar-investigador.component.css'
})
export class PorTurnarInvestigadorComponent implements OnInit, OnDestroy {
  // Lista de servidores públicos turnados a investigadores
  public selectedIds = new Set<number>();

  // Filtros
  public filtroRFC: string = '';
  public filtroNombre: string = '';
  public mostrarModal = false;
  public lstServidoresPublicos: IServidorPublicoTurnadoToInvestigador[] = [];
  public page: number = 1;
  public pageSize: number = 100;

  private turnadoInvestigadorSubscription!: Subscription;

  constructor(
    private turnadoIvestigadorService: TurnadoIvestigadorService,
    private toastService: NotificacionService) {
  }

  ngOnInit() {
    this.turnadoInvestigadorSubscription = this.turnadoIvestigadorService.distribucionSPTurnadoToInvestigador$
      .subscribe(item => {
        this.lstServidoresPublicos = item.servidorPublicoTurnadoPendiente ?? [];
    })
  }

  public exportarExcel() {

  }

  public doAsignaInvestigador() {
    this.abrirModal();
  }

  public abrirModal() {
    if (this.selectedIds.size === 0) {
      this.toastService.show('Para poder Asignar Investigador deberá de seleccionar al menos un servidor público', 'error');
    } else {
      this.mostrarModal = true;
    }
  }

  public cerrarModal() {
    this.mostrarModal = false;
  }

  /** Asignar investigador a las solicitudes seleccionadas */
  public doAsignaInvestigadorPrueba(investigador: ComboModel) {
    const asignadorInvestigador: IAsignadorInvestigador = {
      investigador: investigador,
      idSolicitudEvaluacion: Array.from(this.selectedIds)
    };
    this.turnadoIvestigadorService.doAsignaInvestigadorToServidoresPublicos(asignadorInvestigador).subscribe({
      next: (result) => {
        this.toastService.show('Operación exitosa!', 'success');
        this.turnadoIvestigadorService.notificarCambioCifras(true);
      },
      error: (e: any) => {
        if (e.error && e.error.message) {
          this.toastService.show(e.error.message, 'error');
        } else {
          this.toastService.show('Error al asignar el investigador', 'error');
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
    return this.lstServidoresPublicos
      .slice(start, start + this.pageSize)
      .map(e => e.idSolicitudEvaluacion);
  }

  /** trackBy para mejorar rendimiento */
  public trackById(_: number, item: any): number {
    return item.idFaseEvaluacion;
  }

  get registrosFiltrados(): IServidorPublicoTurnadoToInvestigador[] {
    return this.lstServidoresPublicos.filter(prueba => {
      const nombreCompleto = `${prueba.nombres} ${prueba.apellidoPaterno} ${prueba.apellidoMaterno}`.toLowerCase();
      return (
        nombreCompleto.includes(this.filtroNombre.toLowerCase()) &&
        prueba.rfc?.toLowerCase().includes(this.filtroRFC.toLowerCase())
      );
    });
  }

  ngOnDestroy(): void {
    if (this.turnadoInvestigadorSubscription) {
      this.turnadoInvestigadorSubscription.unsubscribe();
    }
  }

}