import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, effect, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { AUTORIZACION, CedulaIntegracionService, ColumnDef, COLUMNS_BY_ORIGEN_RETURNADO, Id, INTEGRACION, Origen, REVISION, VALIDACION } from '../../service/cedula-integracion.service';
import { IntegracionCedulaResumen } from '../../models/cedula-integracion.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TipoFaseTurnadoEnum } from '../../../commons/enums/tipo-fase-turnado.enum';
import { ModalAsignaTurnadorIntegradorComponent } from '../../modal/modal-asigna-turnador-integrador/modal-asigna-turnador-integrador.component';
import { ComboModel } from '../../../commons/models/combo.model';
import { IAsignadorEvaluador } from '../../../evaluaciones/evaluaciones.models';

@Component({
  selector: 'app-por-re-turnar-cedula-integracion',
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    NotificacionComponent,
    ModalAsignaTurnadorIntegradorComponent
  ],
  templateUrl: './por-re-turnar-cedula-integracion.component.html',
  styleUrl: './por-re-turnar-cedula-integracion.component.css'
})
export class PorReTurnarCedulaIntegracionComponent implements OnInit {

  // IDs seleccionados (en todo el dataset)
  private readonly selectedIds = signal<Set<Id>>(new Set<Id>());

  // Estados del checkbox maestro
  readonly allChecked = signal(false);
  readonly someChecked = signal(false);

  // Filtros
  readonly filtroNombre = signal<string>('');
  readonly filtroRFC = signal<string>('');

  // Origen, identifica como se va a comportar el componente
  readonly origen = signal<Origen>(null as any);

  // Estado de paginación
  readonly page = signal(1);
  readonly pageSize = 100; // o signal si lo mueves también

  // Servicio de datos
  public cedulaIntegracionService = inject(CedulaIntegracionService);
  
  // Visor de notificaciones
  public toastService = inject(NotificacionService);
  
  // Modal
  public mostrarModal = false;
  
  // Destrucción del componente
  private readonly destroyRef = inject(DestroyRef);
  // Tipo de fase turnado
  public tipoFaseTurnado = signal<TipoFaseTurnadoEnum | null>(null);

  constructor() {}

  ngOnInit(): void {
    // Suscripción a los datos del servicio
    this.cedulaIntegracionService.distribucionPruebasTurnadas$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(item => this.setSource(item.pruebasEvaluacionAsignadas ?? []));

    if (this.origen() === INTEGRACION) {
      this.tipoFaseTurnado.set(TipoFaseTurnadoEnum.ELABORACION_INTEGRACION);
    }
    if (this.origen() === REVISION) {
      this.tipoFaseTurnado.set(TipoFaseTurnadoEnum.REVISION_INTEGRACION);
    }
    if (this.origen() === AUTORIZACION) {
      this.tipoFaseTurnado.set(TipoFaseTurnadoEnum.AUTORIZACION_INTEGRACION);
    }
    if (this.origen() === VALIDACION) {
      this.tipoFaseTurnado.set(TipoFaseTurnadoEnum.VALIDACION_INTEGRACION);
    }

  }

  // Items visibles en la página actual (calculado a partir del filtrado y la paginación)
  readonly currentPageItems = computed(() => {
    const list = this.pruebasEvaluacionFiltradas(); // tu función/signal existente
    const start = (this.page() - 1) * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  // Efecto: cada vez que cambien la página, el filtrado o la selección, recalcula el maestro
  private readonly recomputeMaster = effect(() => {
    const visibles = this.currentPageItems();
    const sel = this.selectedIds();
    // Si no hay visibles, desmarca todo
    if (visibles.length === 0) {
      this.allChecked.set(false);
      this.someChecked.set(false);
      return;
    }
    // Cuenta cuántos de los visibles están seleccionados
    const totalVisibles = visibles.length;
    const seleccionadosEnPagina = visibles.reduce(
      (acc, row) => acc + (sel.has(row.idIntegracionCedula) ? 1 : 0),
      0
    );
    // Lógica del checkbox maestro
    const all = seleccionadosEnPagina === totalVisibles;
    const some = seleccionadosEnPagina > 0 && !all;
    // Actualiza los estados
    this.allChecked.set(all);
    this.someChecked.set(some);
  });

  // Helpers de selección
  public isSelected(id: Id): boolean {
    return this.selectedIds().has(id);
  }

  // Marcar / desmarcar todos los visibles
  public toggle(id: Id, ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const clone = new Set(this.selectedIds());
    if (input.checked) {
      clone.add(id);
    } else {
      clone.delete(id);
    }
    // Actualizar la selección
    this.selectedIds.set(clone);
  }

  // Marcar / desmarcar todos los visibles
  public toggleAll(ev: Event): void {
    const checked = (ev.target as HTMLInputElement).checked;
    const visibles = this.currentPageItems();
    const clone = new Set(this.selectedIds());
    if (checked) {
      // Seleccionar todos los visibles
      for (const row of visibles) 
        clone.add(row.idIntegracionCedula);
    } else {
      // Quitar todos los visibles
      for (const row of visibles) 
        clone.delete(row.idIntegracionCedula);
    }
    // Actualizar la selección
    this.selectedIds.set(clone);
  }


  // Data
  private readonly source = signal<IntegracionCedulaResumen[]>([]);

  // Identificamos las columnas a mostrar según el origen
  readonly columns = computed<ColumnDef<IntegracionCedulaResumen>[]>(() => {
    return COLUMNS_BY_ORIGEN_RETURNADO[this.origen()];
  });

  // Filtrado por Nombre (concat) y RFC, sobre la data actual
  readonly pruebasEvaluacionFiltradas = computed<IntegracionCedulaResumen[]>(() => {
    const nombreNeedle = this.filtroNombre().trim().toLowerCase();
    const rfcNeedle = this.filtroRFC().trim().toLowerCase();
    // Filtrado por Nombre y RFC
    return this.source().filter(r => {
      const nombreFull = `${r.nombre ?? ''} ${r.apellidoPaterno ?? ''} ${r.apellidoMaterno ?? ''}`
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();

      const rfc = (r.rfc ?? '').toLowerCase();
      const matchNombre = !nombreNeedle || nombreFull.includes(nombreNeedle);
      const matchRfc = !rfcNeedle || rfc.includes(rfcNeedle);
      return matchNombre && matchRfc;
    });
  });

  // Helper para cambiar origen de forma segura
  public setOrigen(o: Origen) {
    this.origen.set(o);
  }

  // Helper para setear datos
  public setSource(rows: IntegracionCedulaResumen[]) {
    this.source.set(rows ?? []);
  }

  // Cambio de página
  public onPageChange(p: number) {
    this.page.set(p);
  }

  public trackById = (_: number, row: { idIntegracionCedula: Id }) => row.idIntegracionCedula;


  public exportarExcel() {
    
  }

  public doAsignaEvaluador() {
    this.abrirModal();
  }

  public cerrarModal() {
    this.mostrarModal = false;
  }

  public abrirModal() {
    if (this.selectedIds().size === 0) {
      this.toastService.show('Para poder Asignar Evaluador deberá de seleccionar al menos un servidor público', 'error');
    } else {
      this.mostrarModal = true;
    }
  }


  public asignaTurnadorIntegrador(evaluador: ComboModel) {
    const usuariasignadorEvaluador: IAsignadorEvaluador = {
      evaluador: evaluador,
      idsFaseEvaluacion: Array.from(this.selectedIds())
    };
    if (!this.tipoFaseTurnado()) {
      this.toastService.show('No se ha identificado el tipo de fase para asignar el evaluador', 'error');
      return;
    } else {
      this.cedulaIntegracionService.doAsignaEvaluadorPrueba(usuariasignadorEvaluador, this.tipoFaseTurnado()).subscribe({
        next: (result) => {
          this.toastService.show('Operación exitosa!', 'success');
          this.cedulaIntegracionService.notificarCambioCifras(true);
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
  }

}
