import { inject, Injectable } from '@angular/core';
import { FlujoSolicitudEvaluacion, ISolicitudEvaluacion, NewSolicitudEvaluacion, ResponseGenerico, ResponseSolictudEvaluacion, SolicitudExistente } from '../solicitud-evaluacion.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ComboModel, EstatusTask } from '../../commons/models/combo.model';
import { EstatusFlujo } from '../../commons/enums/estatus.flujo.enum';
import { ISolicitudEvaluacionCancelacion } from '../../control-asistencia/solicitud-control-asistencia.model';

export type EntityResponseType = HttpResponse<ResponseSolictudEvaluacion>;
export type EstatusTaskResponseType = HttpResponse<EstatusTask>;
export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root'
})
export class SolicitudEvaluacionServiceService {

  private apiUrlBase = 'http://localhost:3000';

  private apiBackendUrl = 'http://localhost:8081';


  protected readonly http = inject(HttpClient);

  constructor() { }

  /**
   * Permite cambiar el estatus de la solicitud a reprogramar.
   * @param solicitudEvaluacion
   * @returns Observable<ResponseSolictudEvaluacion>
   */
  public doReprogramarSolicitud(solicitud: FlujoSolicitudEvaluacion): Observable<ResponseGenericoType> {
    const apiUrl = `${this.apiBackendUrl}/solicitudes/reprogramar/${solicitud.id}`;
    return this.http.put<ResponseGenerico>(apiUrl, {}, { observe: 'response' });
  }

  public doSaveSolictudEvaluacion(solicitudEvaluacion: FlujoSolicitudEvaluacion): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/solicitudes/${solicitudEvaluacion.id}/fases`;
    let data = {
        "fasesEvaluacion": solicitudEvaluacion.sp.fasesEvaluacion
    }
    return this.http.patch<ResponseSolictudEvaluacion>(apiUrl, data, { observe: 'response' });
  }


  private tareasPorProgramarSubject = new BehaviorSubject<FlujoSolicitudEvaluacion[]>([]);
  public tareasPorProgramar$: Observable<FlujoSolicitudEvaluacion[]> = this.tareasPorProgramarSubject.asObservable();

  private tareasProgramadasSubject = new BehaviorSubject<FlujoSolicitudEvaluacion[]>([]);
  public tareasProgramadas$: Observable<FlujoSolicitudEvaluacion[]> = this.tareasProgramadasSubject.asObservable();

  // Actualiza el valor y notifica a los suscritos
  public setTareasPorProgramar(tareas: FlujoSolicitudEvaluacion[]): void {
    this.tareasPorProgramarSubject.next(tareas);
  }

  public setTareasProgramadas(tareas: FlujoSolicitudEvaluacion[]): void {
    this.tareasProgramadasSubject.next(tareas);
  }

  /**
   * Permite solicitud de evaluación
   * @param idProceso
   * @returns FlujoSolicitudEvaluacion
   */
  public getSolicitudById(idSolicitudEvaluacion: number): Observable<any> {
    const apiUrl = `${this.apiBackendUrl}/solicitudes/${idSolicitudEvaluacion}`;
    return this.http.get<any>(apiUrl);
  }

  /**
   * Permite cancelar la solicitud de evaluación.
   * @param idSolicitudEvaluacion Id de la solicitud de evaluación
   * @param solicitudEvaluacion Solicitud de evaluación
   * @returns
   */
  public postCancelarSolicitudEvaluacion(idSolicitudEvaluacion: number,
    solicitudEvaluacion: ISolicitudEvaluacionCancelacion): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/solicitudes/${idSolicitudEvaluacion}/cancelar`;
    return this.http.post<ResponseSolictudEvaluacion>(apiUrl, solicitudEvaluacion, { observe: 'response' });
  }

  public doMoveToPhasePorProgramar(solicitudEvaluacion: FlujoSolicitudEvaluacion): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/solicitudes/${solicitudEvaluacion.id}/moveToPhasePorProgramar`;
    let data = {
        "fasesEvaluacion": solicitudEvaluacion.sp.fasesEvaluacion
    }
    return this.http.post<ResponseSolictudEvaluacion>(apiUrl, data, { observe: 'response' });
  }

  /**
   * Permite solicitud de evaluación
   * @param idProceso
   * @returns FlujoSolicitudEvaluacion
   */
  public getSolicitudEvaluacion(idProceso: string | null): Observable<FlujoSolicitudEvaluacion> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza/${idProceso}`;
    return this.http.get<FlujoSolicitudEvaluacion>(apiUrl);
  }

  /**
   * Verifica si existe una solicitud por RFC
   * @param rfc
   * @returns listado de solicitudes.
   */
  public validarSolicitudPorRfc(rfc: string): Observable<SolicitudExistente[]> {
    const url = `${this.apiBackendUrl}/solicitudes/rfc/${rfc}`;
    return this.http.get<SolicitudExistente[]>(url);
  }

  /**
   * Permite obtener todas las solicitudes de evaluación que se encuentran en el sistema.
   * @returns Observable<FlujoSolicitudEvaluacion[]>
   */
  public getFlujoSolicitudEvaluacion(): Observable<FlujoSolicitudEvaluacion[]> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza`;
    return this.http.get<FlujoSolicitudEvaluacion[]>(apiUrl);
  }

  /**
   * Permite obtener las solicitudes de evaluación que estan programadas o en otro caso.
   * Con los estatus POR ATENDER, REPROGRAMADA y PROGRAMADA.
   * @returns Observable<FlujoSolicitudEvaluacion[]>
   */
  public getFlujoSolicitudEvaluacionByEstatus(tipoFlujo: string): Observable<FlujoSolicitudEvaluacion[]> {
    let estatusPermitidos = null;
    if (tipoFlujo == EstatusFlujo.PROGRAMADA) {
      estatusPermitidos = [EstatusFlujo.PROGRAMADA];
    } else {
      estatusPermitidos = ["POR_ATENDER", EstatusFlujo.REPROGRAMADA];
    }
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza`;
    return this.http.get<FlujoSolicitudEvaluacion[]>(apiUrl).pipe(
    map((tareas) =>
      tareas.filter((t) =>
        t.sp?.estatusEvaluacion !== undefined &&
        t.sp?.estatusEvaluacion !== null &&
        estatusPermitidos.includes(t.sp.estatusEvaluacion as EstatusFlujo)
      )
    )
  );
  }

  public doCreate(solicitudEvaluacion: NewSolicitudEvaluacion): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza`;
    let data = {
      "estatusEvaluacion": solicitudEvaluacion.estatusEvaluacion,
      "sp": solicitudEvaluacion
    }
    return this.http.post<ResponseSolictudEvaluacion>(apiUrl, data, { observe: 'response' });
  }

  public doUpdate(solicitudEvaluacion: ISolicitudEvaluacion, idProceso: string | null): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/solicitudes/${idProceso}`;
    return this.http.put<ResponseSolictudEvaluacion>(apiUrl, solicitudEvaluacion, { observe: 'response' });
  }

  public getEstatusTask(id: string | undefined): Observable<EstatusTask[]> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza/${id}/tasks`;
    return this.http.get<EstatusTask[]>(apiUrl);
  }

  public getInstituciones(): Observable<ComboModel[]> {
    const apiUrl = `${this.apiUrlBase}/instituciones`;
    return this.http.get<any[]>(apiUrl).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.institucion
        }))
      )
    );
  }

  public getSolicitantes(): Observable<ComboModel[]> {
    const apiUrl = `${this.apiUrlBase}/solicitantes`;
    return this.http.get<any[]>(apiUrl).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.solicitante
        }))
      )
    );
  }

  getViasSolicitud(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/viasSolicitud`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.via
        }))
      )
    );
  }

  public getObjetivosEvaluacion(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/objetivosEvaluacion`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.objetivo
        }))
      )
    );
  }

  public getEstadosCiviles(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/estadosCiviles`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.estadoCivil
        }))
      )
    );
  }

  public getEstados(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/estados`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.estado
        }))
      )
    );
  }

  public getPuestos(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/puestos`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.puesto
        }))
      )
    );
  }

  public getNiveles(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/niveles`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.nivel
        }))
      )
    );
  }

  public getUnidadesResponsables(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/unidadesResponsables`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.unidadResponsable
        }))
      )
    );
  }

  public getSedes(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/sedes`).pipe(
      map(data =>
        data.map(item => ({
          value: Number(item.id),
          label: item.sede
        }))
      )
    );
  }

  public getGeneros(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/generos`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.genero
        }))
      )
    );
  }

  public getEscolaridades(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/escolaridades`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.escolaridad
        }))
      )
    );
  }

  public getMotivosEvaluacion(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/motivosEvaluacion`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.motivo
        }))
      )
    );
  }

  public getUnidadesAdministrativas(): Observable<ComboModel[]> {
    return this.http.get<any[]>(`${this.apiUrlBase}/unidadesAdministrativas`).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.unidadAdministrativa
        }))
      )
    );
  }

}
