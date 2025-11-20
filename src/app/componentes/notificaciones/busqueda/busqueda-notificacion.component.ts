import { Component, inject, Input, signal } from '@angular/core';
import { FiltroNotificacionComponent } from './filtro-notificacion/filtro-notificacion.component';
import {
  NotificacionNotificadaRowDTO,
  NotificacionRowDTO,
  NotificacionSearchCriteria,
  PageRequest,
  TIPO_GESTION_NOTIFICACION,
} from '../models/notificacion-busqueda';
import { ResultadosNotificacionComponent } from './resultados-notificacion/resultados-notificacion.component';
import { NotificacionesApiService, RESULTADOS_NOTIFICACION_PAGE_SIZE } from '../service/notificaciones.api.service';

@Component({
  selector: 'app-busqueda-notificacion',
  imports: [FiltroNotificacionComponent, ResultadosNotificacionComponent],
  templateUrl: './busqueda-notificacion.component.html',
  styleUrl: './busqueda-notificacion.component.css',
})
export class BusquedaNotificacionComponent {

  private api = inject(NotificacionesApiService);

  @Input({ required: true })
  public tipoGestionNotificacion: TIPO_GESTION_NOTIFICACION | null = null;

  // El tipo lo defines por ruta, tab, o selector
  readonly tipo = signal<TIPO_GESTION_NOTIFICACION>(
    TIPO_GESTION_NOTIFICACION.POR_NOTIFICAR
  );

  readonly rows = signal<NotificacionRowDTO[]>([]);
  readonly total = signal<number | null>(null);
  readonly loading = signal<boolean>(false);

  // Paginación 1-based
  readonly page = signal<number>(1);
  readonly pageSize = signal<number>(RESULTADOS_NOTIFICACION_PAGE_SIZE);

  // Criterios actuales para navegar entre páginas sin perder filtros
  private lastCriteria: NotificacionSearchCriteria | null = null;

  onBuscar(criteria: NotificacionSearchCriteria) {
    this.lastCriteria = criteria;
    this.page.set(1);         // Reinicia a la primera página
    this.loadPage();
  }

  onPageChange(newPage: PageRequest) {
    this.page.set(newPage.page);
    this.pageSize.set(newPage.size);
    this.loadPage();
  }

  private loadPage() {
    if (!this.lastCriteria) return;
    this.loading.set(true);

    const pr: PageRequest = { page: this.page(), size: this.pageSize() };
    const tipo = this.tipo();

    let req$;
    switch (tipo) {
      case TIPO_GESTION_NOTIFICACION.POR_NOTIFICAR:
        req$ = this.api.buscarPorNotificar(this.lastCriteria, pr);
        break;
      case TIPO_GESTION_NOTIFICACION.POR_REVISAR:
        req$ = this.api.buscarPorRevisar(this.lastCriteria, pr);
        break;
      case TIPO_GESTION_NOTIFICACION.NOTIFICADAS:
        req$ = this.api.buscarNotificadas(this.lastCriteria, pr);
        break;
    }
    req$.subscribe({
      next: (resp) => {
        this.rows.set(resp.items ?? []);
        this.total.set(resp.total ?? 0);
        // Si el backend es 1-based, resp.page coincide. Si es 0-based, ajusta aquí.
        this.page.set(resp.page ?? this.page());
        this.loading.set(false);
      },
      error: (e) => {
        console.warn('Error al cargar las notificaciones', e);
        this.rows.set([]);
        this.total.set(0);
        this.loading.set(false);
      }
    });
  }

  onAction(ev: any) {
    if (ev.type === 'navegar') {
      // this.router.navigate(['/siec/gestionar', ev.row.idNotificacionExpediente]);
    }
    if (ev.type === 'descargar-acuse') {
      this.api.descargarAcuse((ev.row as NotificacionNotificadaRowDTO).idExpediente)
        .subscribe();
    }
  }
}
