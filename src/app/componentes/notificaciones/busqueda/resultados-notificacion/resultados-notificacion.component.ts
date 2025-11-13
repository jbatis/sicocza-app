import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NotificacionAction, NotificacionBaseRowDTO, NotificacionNotificadaRowDTO, NotificacionRowDTO, TIPO_GESTION_NOTIFICACION } from '../../models/notificacion-busqueda';
import { PageRequest, RESULTADOS_NOTIFICACION_PAGE_SIZE } from '../../service/notificaciones.api.service';

@Component({
  selector: 'app-resultados-notificacion',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './resultados-notificacion.component.html',
  styleUrl: './resultados-notificacion.component.css'
})
export class ResultadosNotificacionComponent {

  /**
   * Tipo de gestión que determina las columnas visibles.
   */
  @Input({ required: true }) 
  public tipoGestionNotificacion!: TIPO_GESTION_NOTIFICACION;

  /**
   * Resultados a pintar en la tabla.
   * El contenedor debe pasar el arreglo correspondiente al tipo.
   */
  @Input() 
  public data: NotificacionRowDTO[] = [];

  /** Muestra skeleton/loader simple y deshabilita acciones. */
  @Input() 
  public loading = false;

  /** Total opcional para mostrar conteo (ej. paginación server-side). */
  @Input() 
  public total: number | null = null;

  /** Evento de acción por fila. */
  @Output() 
  public action = new EventEmitter<NotificacionAction>();
  
  @Output() 
  public pageChange = new EventEmitter<PageRequest>(); // emite nueva página 1-based con pageSize sincronizado

  // Estado de paginación controlado por el contenedor
  @Input() 
  public currentPage = 1;
  
  @Input()
  public pageSize = RESULTADOS_NOTIFICACION_PAGE_SIZE;

  // TrackBy para performance en *ngFor
  trackById = (_: number, r: NotificacionRowDTO) => r.idNotificacionExpediente;

  // Helpers
  isPorNotificar(): boolean {
    return this.tipoGestionNotificacion === TIPO_GESTION_NOTIFICACION.POR_NOTIFICAR;
  }
  isPorRevisar(): boolean {
    return this.tipoGestionNotificacion === TIPO_GESTION_NOTIFICACION.POR_REVISAR;
  }
  isNotificadas(): boolean {
    return this.tipoGestionNotificacion === TIPO_GESTION_NOTIFICACION.NOTIFICADAS;
  }

  /** Formatea ISO yyyy-MM-dd → dd/MM/yyyy (si ya viene formateado, lo respeta) */
  fmtFecha(v?: string | null): string {
    const s = (v ?? '').trim();
    if (!s) return '';
    // Si ya parece dd/MM/yyyy
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(s)) return s;
    // Si parece yyyy-MM-dd
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) return `${m[3]}/${m[2]}/${m[1]}`;
    return s; // fallback
  }

  onNavegar(row: NotificacionBaseRowDTO) {
    if (this.loading) return;
    this.action.emit({ type: 'navegar', row });
  }

  onDescargarAcuse(row: NotificacionNotificadaRowDTO) {
    if (this.loading) return;
    this.action.emit({ type: 'descargar-acuse', row });
  }

  get totalPages(): number {
    if (!this.total || !this.pageSize) return 1;
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  private emitPage(targetPage: number) {
    this.pageChange.emit({ page: targetPage, size: this.pageSize });
  }

  onPrev() { 
    if (!this.loading && this.currentPage > 1) 
      this.emitPage(this.currentPage - 1);
  }
  
  onNext() { 
    if (!this.loading && this.currentPage < this.totalPages) 
      this.emitPage(this.currentPage + 1);
  }

}
