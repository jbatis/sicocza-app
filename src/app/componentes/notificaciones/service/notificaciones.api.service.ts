import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { NotificacionRowDTO, NotificacionSearchCriteria } from '../models/notificacion-busqueda';
import { HttpClient, HttpParams } from '@angular/common/http';

export const RESULTADOS_NOTIFICACION_PAGE_SIZE = 200;

export interface PageRequest {
  page: number;
  size: number;
}

export interface PagedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class NotificacionesApiService {

  private http = inject(HttpClient);
  private baseUrl = '/api/v1/notificaciones';

  buscarPorNotificar(criteria: NotificacionSearchCriteria, pr: PageRequest):
    Observable<PagedResponse<NotificacionRowDTO>> {
    const url = `${this.baseUrl}/por-notificar/buscar`;
    return this.getPaged<PagedResponse<NotificacionRowDTO>>(url, criteria, pr);
  }

  buscarPorRevisar(criteria: NotificacionSearchCriteria, pr: PageRequest):
    Observable<PagedResponse<NotificacionRowDTO>> {
    const url = `${this.baseUrl}/por-revisar/buscar`;
    return this.getPaged<PagedResponse<NotificacionRowDTO>>(url, criteria, pr);
  }

  buscarNotificadas(criteria: NotificacionSearchCriteria, pr: PageRequest):
    Observable<PagedResponse<NotificacionRowDTO>> {
    const url = `${this.baseUrl}/notificadas/buscar`;
    return this.getPaged<PagedResponse<NotificacionRowDTO>>(url, criteria, pr);
  }

  descargarAcuse(idIntegracionCedula: number) {
    return this.http.get(`${this.baseUrl}/acuse/${idIntegracionCedula}`, { responseType: 'blob' });
  }

  // ---------- Helpers ----------
  private getPaged<T>(url: string, criteria: NotificacionSearchCriteria, pr: PageRequest): Observable<T> {
    let params = new HttpParams()
      .set('page', String(pr.page))   // si el backend es 0-based usa (pr.page - 1)
      .set('size', String(pr.size));

    // Mapear criterios a query params (solo si tienen valor)
    const c = this.normCriteria(criteria);

    params = this.appendIf(params, 'nombre', c.nombre);
    params = this.appendIf(params, 'curp', c.curp);
    params = this.appendIf(params, 'dependencia', c.dependencia);
    params = this.appendIf(params, 'puesto', c.puesto);
    params = this.appendIf(params, 'folioExpediente', c.folioExpediente);

    // Fechas (solo aplican en NOTIFICADAS; si las envías en otros tipos, el backend puede ignorarlas)
    params = this.appendIf(params, 'fechaAcuse', c.fechaAcuse);                     // yyyy-MM-dd
    params = this.appendIf(params, 'fechaMaximaEvaluacion', c.fechaMaximaEvaluacion); // yyyy-MM-dd

    // (Opcional) sort
    // params = params.set('sort', 'nombre,asc'); // ejemplo

    return this.http.get<T>(url, { params });
  }

  private appendIf(params: HttpParams, key: string, value?: string | null): HttpParams {
    return value ? params.set(key, value) : params;
  }

  // Normaliza criterios: trims, CURP upper, fechas a ISO (yyyy-MM-dd)
  private normCriteria(c: NotificacionSearchCriteria): NotificacionSearchCriteria {
    const clean = (v?: string | null) => {
      const t = (v ?? '').trim();
      return t.length ? t : null;
    };

    const toIso = (v?: string | null): string | null => {
      const s = (v ?? '').trim();
      if (!s) return null;
      // dd/MM/yyyy -> yyyy-MM-dd
      const ddmmyyyy = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if (ddmmyyyy) return `${ddmmyyyy[3]}-${ddmmyyyy[2]}-${ddmmyyyy[1]}`;
      // yyyy-MM-dd -> ok
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
      return s; // fallback: lo deja como venga
    };

    return {
      nombre: clean(c.nombre),
      curp: clean(c.curp)?.toUpperCase() ?? null,
      dependencia: clean(c.dependencia),
      puesto: clean(c.puesto),
      folioExpediente: clean(c.folioExpediente),
      fechaAcuse: toIso(c.fechaAcuse),
      fechaMaximaEvaluacion: toIso(c.fechaMaximaEvaluacion),
    };
  }

}
