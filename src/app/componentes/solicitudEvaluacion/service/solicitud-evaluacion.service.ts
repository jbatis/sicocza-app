import { inject, Injectable } from '@angular/core';
import { DetalleEvaluacionProgramada, ISolicitudEvaluacion, NewSolicitudEvaluacion, ResponseGenerico, SolicitudEvaluacionResumen, SolicitudExistente } from '../solicitud-evaluacion.model';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ISolicitudEvaluacionCancelacion } from '../../control-asistencia/solicitud-control-asistencia.model';
import { EstatusFlujoEnum } from '../../commons/enums/estatus.flujo.enum';

export type ResponseGenericoType = HttpResponse<ResponseGenerico>;
export type ResponseDetalleEvaluacionProgramada = HttpResponse<DetalleEvaluacionProgramada>;

@Injectable({
  providedIn: 'root'
})
export class SolicitudEvaluacionServiceService {

  private apiBackendUrl = 'http://localhost:8080';
  private contextBackendUrl = 'siec-service';
  private pathService = 'api/v1/gestion-solicitud-evaluacion';
  private apiUrlBase = `${this.apiBackendUrl}/${this.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  private tareasPorProgramarSubject = new BehaviorSubject<SolicitudEvaluacionResumen[]>([]);
  public tareasPorProgramar$: Observable<any[]> = this.tareasPorProgramarSubject.asObservable();

  private tareasProgramadasSubject = new BehaviorSubject<SolicitudEvaluacionResumen[]>([]);
  public tareasProgramadas$: Observable<any[]> = this.tareasProgramadasSubject.asObservable();

  // Actualiza el valor y notifica a los suscritos
  public setTareasPorProgramar(tareas: any[]): void {
    this.tareasPorProgramarSubject.next(tareas);
  }

  // Actualiza el valor y notifica a los suscritos
  public setTareasProgramadas(tareas: any[]): void {
    this.tareasProgramadasSubject.next(tareas);
  }

  /**
   * Permite realizar la persistencia de la solcitud de evaluación orientada a un SP
   * @param solicitudEvaluacion 
   * @returns 
   */
  public doCreateSolicitudEvaluacion(solicitudEvaluacion: NewSolicitudEvaluacion): Observable<any> {
    const apiUrl = `${this.apiUrlBase}`;
    return this.http.post<any>(apiUrl, solicitudEvaluacion, { observe: 'response' });
  }

  /**
   * Permite realizar la persistencia de la solicitud de evaluación orientada a un SP
   * @param solicitudEvaluacion 
   * @returns 
   */
  public doUpdateSolicitudEvaluacion(solicitudEvaluacion: ISolicitudEvaluacion): Observable<any> {
    const apiUrl = `${this.apiUrlBase}`;
    return this.http.put<any>(apiUrl, solicitudEvaluacion, { observe: 'response' });
  }

  /**
   * Permite obtener la información de la solicitud de evaluación.
   * @param solicitudEvaluacion 
   * @returns solicitudEvaluacion 
   */
  public getSolicitudCandidatos(idSolicitudEvaluacion: number | string): Observable<ISolicitudEvaluacion> {
    const apiUrl = `${this.apiUrlBase}`;
    const params = new HttpParams().set('idSolicitudEvaluacion', idSolicitudEvaluacion);
    return this.http.get<ISolicitudEvaluacion>(apiUrl, { params });
  }

  /**
   * Verifica si existe una solicitud por RFC
   * @param rfc
   * @returns listado de solicitudes.
   */
  public validarSolicitudPorRfc(rfc: string): Observable<boolean> {
    const url = `${this.apiUrlBase}/search-by-rfc`;
    const params = new HttpParams().set('rfc', rfc);
    return this.http.get<boolean>(url, { params });
  }

  /**
   * Permite obtener las solicitudes pendientes por programar existentes.
   */
  public getSolicitudesPorProgramar(): Observable<SolicitudEvaluacionResumen[]> {
    const url = `${this.apiUrlBase}/por-programar`;
    return this.http.get<SolicitudEvaluacionResumen[]>(url);
  }

  /**
   * Permite obtener las solicitudes programadas existentes.
   */
  public getSolicitudesProgramadas(): Observable<SolicitudEvaluacionResumen[]> {
    const url = `${this.apiUrlBase}/programadas`;
    return this.http.get<SolicitudEvaluacionResumen[]>(url);
  }

  /**
   * Permite obtener el registro de solicitud de evaluación
   * @param idSolicitud
   * @returns any
   */
  public getDetalleEvaluacionProgramada(idSolicitud: any): Observable<DetalleEvaluacionProgramada> {
    const url = `${this.apiUrlBase}/detalle-evaluacion?idSolicitud=`+idSolicitud;
    return this.http.get<DetalleEvaluacionProgramada>(url);
  }

  /**
   * Permite realizar el guardado de la programación.
   * @param solicitudEvaluacion 
   * @returns 
   */
  public doSaveConfiguracionFasesEvaluacion(solicitudEvaluacion: DetalleEvaluacionProgramada): Observable<ResponseDetalleEvaluacionProgramada> {
    const apiUrl = `${this.apiUrlBase}/configuracion-programacion/fases-evaluacion`;
    return this.http.post<DetalleEvaluacionProgramada>(apiUrl, solicitudEvaluacion, { observe: 'response' });
  }

  /**
   * Permite realizar el guardado de las fases de evaluación y pasar a estatus de programación.
   * @param solicitudEvaluacion 
   * @returns 
   */
  public doProgramaConfiguracionFasesEvaluacion(solicitudEvaluacion: DetalleEvaluacionProgramada): Observable<ResponseDetalleEvaluacionProgramada> {
    const apiUrl = `${this.apiUrlBase}/programa/fases-evaluacion`;
    return this.http.post<DetalleEvaluacionProgramada>(apiUrl, solicitudEvaluacion, { observe: 'response' });
  }

  /**
   * Permite cambiar el estatus de la solicitud a reprogramar.
   * @param solicitudEvaluacion
   * @returns Observable<ResponseGenerico>
   */
  public doCambiaEstatusSolicitudEvaluacion(idSolicitudEvaluacion: number, estatusSolicitudEvaluacion:number ): Observable<ResponseGenericoType> {
    const apiUrl = `${this.apiUrlBase}/doCambiarEstatusSolicitudEvaluacion`;
    const params = new HttpParams().set('idSolicitudEvaluacion', idSolicitudEvaluacion.toString());
    const cambioEstatus = {
      idSolicitudEvaluacion: idSolicitudEvaluacion,
      idEstatus: estatusSolicitudEvaluacion
    }
    return this.http.post<ResponseGenerico>(apiUrl, cambioEstatus, { observe: 'response' });
  }

  /**
   * Permite obtener las funciones de evaluación de una solicitud.
   * @param solicitudEvaluacionCancelacion
   * @returns Observable<ResponseGenerico>
   */
  public getFuncionesEvaluacion(idSolicitudEvaluacion: any): Observable<ResponseGenericoType> {
    const apiUrl = `${this.apiUrlBase}/detalle-evaluacion/funciones`;
    const params = new HttpParams().set('idSolicitudEvaluacion', idSolicitudEvaluacion.toString());
    return this.http.get<ResponseGenerico>(apiUrl, { params, observe: 'response' });
  }

}
