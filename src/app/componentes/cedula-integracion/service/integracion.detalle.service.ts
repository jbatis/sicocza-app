import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, catchError, of, throwError } from "rxjs";
import { environment } from "../../../../environments/environment";
import { DatosEvaluadoDTO, DatosPruebasEvaluadoDTO, ValidacionPruebaResumenDTO } from "../models/integracion-detalle.model";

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

}
