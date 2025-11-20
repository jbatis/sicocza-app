import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { NotificacionPageResponse, NotificacionRowDTO, NotificacionSearchCriteria, PageRequest, PageResponse, TIPO_GESTION_NOTIFICACION } from '../models/notificacion-busqueda';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

export const RESULTADOS_NOTIFICACION_PAGE_SIZE = 100;

@Injectable({ providedIn: 'root' })
export class NotificacionesApiService {

  private http = inject(HttpClient);

  private pathService = 'api/v1/notificacion-expediente';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;


  /**
   * Búsqueda para tipo POR_NOTIFICAR
   */
  buscarPorNotificar(
    criteria: NotificacionSearchCriteria,
    pageReq: PageRequest
  ): Observable<NotificacionPageResponse<NotificacionRowDTO>> {
    return this.buscarPorTipo(TIPO_GESTION_NOTIFICACION.POR_NOTIFICAR, criteria, pageReq);
  }

  /**
   * Búsqueda para tipo POR_REVISAR
   */
  buscarPorRevisar(
    criteria: NotificacionSearchCriteria,
    pageReq: PageRequest
  ): Observable<NotificacionPageResponse<NotificacionRowDTO>> {
    return this.buscarPorTipo(TIPO_GESTION_NOTIFICACION.POR_REVISAR, criteria, pageReq);
  }

  /**
   * Búsqueda para tipo NOTIFICADAS
   */
  buscarNotificadas(
    criteria: NotificacionSearchCriteria,
    pageReq: PageRequest
  ): Observable<NotificacionPageResponse<NotificacionRowDTO>> {
    return this.buscarPorTipo(TIPO_GESTION_NOTIFICACION.NOTIFICADAS, criteria, pageReq);
  }


private buscarPorTipo(
    tipo: TIPO_GESTION_NOTIFICACION,
    criteria: NotificacionSearchCriteria,
    pageReq: PageRequest
  ): Observable<NotificacionPageResponse<NotificacionRowDTO>> {

    // Backend usa el mismo string que el enum de frontend: POR_NOTIFICAR, etc.
    let params = new HttpParams()
      .set('estatusExpediente', tipo);

    if (criteria.nombre) {
      params = params.set('nombre', criteria.nombre.trim());
    }
    if (criteria.curp) {
      params = params.set('curp', criteria.curp.trim());
    }
    if (criteria.dependencia) {
      params = params.set('dependencia', criteria.dependencia.trim());
    }
    // El backend hoy no filtra por puesto, fechaAcuse ni fechaMaximaEvaluacion,
    // si más adelante se agrega, aquí se mapean los parámetros.
    if (criteria.folioExpediente) {
      params = params.set('folio', criteria.folioExpediente.trim());
    }

    // Componente usa page 1-based; backend Spring espera 0-based
    const zeroBasedPage = (pageReq.page ?? 1) - 1;
    params = params.set('page', String(zeroBasedPage));
    params = params.set('size', String(pageReq.size ?? RESULTADOS_NOTIFICACION_PAGE_SIZE));

    const url = `${this.apiUrlBase}/buscar`;
    console.log('NotificacionesApiService.buscarPorTipo', { url, params });
    return this.http
      .get<PageResponse<NotificacionRowDTO>>(url, { params })
      .pipe(
        map((resp) => {
          const items: NotificacionRowDTO[] = (resp.content ?? []).map(row => ({
            ...row,
            nombreCompleto: `${row.nombre} ${row.apellidoPaterno} ${row.apellidoMaterno}`.trim()
          }));

          const pageResponse: NotificacionPageResponse<NotificacionRowDTO> = {
            items,
            total: resp.totalElements ?? 0,
            page: (resp.number ?? 0) + 1, // lo regresamos 1-based para el componente
            size: resp.size ?? pageReq.size ?? RESULTADOS_NOTIFICACION_PAGE_SIZE
          };

          return pageResponse;
        })
      );
  }

  descargarAcuse(idIntegracionCedula: number) {
    return this.http.get(`${this.apiUrlBase}/acuse/${idIntegracionCedula}`, { responseType: 'blob' });
  }

  // ---------- Helpers ----------
  private getPaged<T>(url: string, criteria: NotificacionSearchCriteria, pr: PageRequest): Observable<T> {
    let params = new HttpParams()
      .set('page', String(pr.page))   // si el backend es 0-based usa (pr.page - 1)
      .set('size', String(pr.size));

    // Mapear criterios a query params (solo si tienen valor)
    const criterias = this.normCriteria(criteria);

    params = this.appendIf(params, 'nombre', criterias.nombre);
    params = this.appendIf(params, 'curp', criterias.curp);
    params = this.appendIf(params, 'dependencia', criterias.dependencia);
    params = this.appendIf(params, 'puesto', criterias.puesto);
    params = this.appendIf(params, 'folioExpediente', criterias.folioExpediente);

    // Fechas (solo aplican en NOTIFICADAS; si las envías en otros tipos, el backend puede ignorarlas)
    params = this.appendIf(params, 'fechaAcuse', criterias.fechaAcuse);                     // yyyy-MM-dd
    params = this.appendIf(params, 'fechaMaximaEvaluacion', criterias.fechaMaximaEvaluacion); // yyyy-MM-dd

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
