import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, catchError, map, of, switchMap, throwError } from "rxjs";
import { environment } from "../../../../environments/environment";
import { DatosEvaluadoDTO, DatosPruebasEvaluadoDTO, ValidacionPruebaResumenDTO } from "../models/integracion-detalle.model";
import { DetalleSegmentoIntegracionForm, DetalleSegmentoIntegracionView, SegmentoDetalleIntegracionEnum } from "../models/common-integracion.model";
import { DiagnosticoIntegracionDTO, DiagnosticoIntegracionParserDTO, IntegracionDetalleRef } from "../models/resultados-integracion-cedula.model";

@Injectable({
  providedIn: 'root'
})
export class IntegracionDetalleService {

  /**
   * Servicio para obtener información común de la aplicación
   */
  private pathService = 'api/v1/integracion-detalle';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  constructor(private readonly http: HttpClient) { }

  public getSegmento(id: number, segmento: SegmentoDetalleIntegracionEnum): Observable<DetalleSegmentoIntegracionView> {
    return this.http.get<DetalleSegmentoIntegracionView>(`${this.apiUrlBase}/${id}/${segmento}`)
      .pipe(catchError((err: HttpErrorResponse) => throwError(() => err)));
  }

  public doActualizarSegmento(id: number, segmento: SegmentoDetalleIntegracionEnum, form: DetalleSegmentoIntegracionForm): 
  Observable<void> {
    const fd = new FormData();
    fd.append('detalleIntegracion', form.detalleIntegracion);
    if (form.documento) fd.append('documento', form.documento);
    return this.http.patch<void>(`${this.apiUrlBase}/${id}/${segmento}`, fd, {
      observe: 'response'
    }).pipe(
      map(() => void 0),
      catchError((err: HttpErrorResponse) => throwError(() => err))
    );
  }

  /**
   * Obtiene la información del evaluado asociada a un detalle de integración.
   * Si el backend responde 404 (no encontrado) se retorna null.
   */
  public getDatosEvaluado(idIntegracionCedula: number | null | undefined): Observable<DatosEvaluadoDTO | null> {
    if (idIntegracionCedula === null || idIntegracionCedula === undefined) {
      return throwError(() => new Error('El identificador de cédula de integración es requerido'));
    }

    const url = `${this.apiUrlBase}/datos-evaluado`;
    const params = new HttpParams().set('idIntegracionCedula', idIntegracionCedula.toString());

    return this.http.get<DatosEvaluadoDTO>(url, { params }).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          return of(null);
        }
        return throwError(() => error);
      })
    );
  }

  /**
   * Obtiene la información de las pruebas aplicadas al evaluado en la cédula de integración.
   * Si el backend responde 404 (no encontrado) se retorna un arreglo vacío.
   */
  public getDatosPruebasEvaluado(idSolicitudEvaluacion: number | null | undefined): Observable<DatosPruebasEvaluadoDTO[]> {
    if (idSolicitudEvaluacion === null || idSolicitudEvaluacion === undefined) {
      return throwError(() => new Error('El identificador de solicitud de evaluación es requerido'));
    }

    const url = `${this.apiUrlBase}/datos-pruebas-evaluado`;
    const params = new HttpParams().set('idSolicitudEvaluacion', idSolicitudEvaluacion.toString());

    return this.http.get<DatosPruebasEvaluadoDTO[]>(url, { params }).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          return of([]);
        }
        return throwError(() => error);
      })
    );
  }

  /**
   * Recupera el resumen de conclusiones por prueba para una captura de cédula específica.
   * Si el backend responde 404 (no encontrado) se retorna un arreglo vacío.
   */
  public getResumenConclusionesEvaluacion(idCapturaCedula: number | null | undefined): Observable<ValidacionPruebaResumenDTO[]> {
    if (idCapturaCedula === null || idCapturaCedula === undefined) {
      return throwError(() => new Error('El identificador de captura de cédula es requerido'));
    }

    const url = `${this.apiUrlBase}/conclusione-evaluacion`;
    const params = new HttpParams().set('idCapturaCedula', idCapturaCedula.toString());

    return this.http.get<ValidacionPruebaResumenDTO[]>(url, { params }).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          return of([]);
        }
        return throwError(() => error);
      })
    );
  }


  public upsert(idIntegracionCedula: number | null | undefined, body: DiagnosticoIntegracionParserDTO): Observable<DiagnosticoIntegracionParserDTO> {
    if (!idIntegracionCedula) {
      return throwError(() => new Error('El identificador de cédula de integración es requerido para upsert.'));
    }
    //const params = new HttpParams().set('idIntegracionCedula', String(idIntegracionCedula));
    return this.http.put<DiagnosticoIntegracionParserDTO>(`${this.apiUrlBase}/upsert/${idIntegracionCedula}`, body);
  }

  public getByIntegracionDetalle(idIntegracionCedula: number | null | undefined): Observable<DiagnosticoIntegracionParserDTO | null> {
    if (!idIntegracionCedula) {
      return throwError(() => new Error('El identificador de cédula de integración es requerido para obtener el diagnóstico.'));
    }
    return this.http.get<DiagnosticoIntegracionParserDTO>(`${this.apiUrlBase}/diagnostico-integracion/${idIntegracionCedula}`, {
      observe: 'response'
    }).pipe(
      map(resp => resp.status === 204 ? null : (resp.body as DiagnosticoIntegracionParserDTO)),
      catchError((e: HttpErrorResponse) => {
        // Aquí puedes loguear o mapear errores
        if (e.status === 404 || e.status === 204) return of(null);
        throw e;
      })
    );
  }

}
