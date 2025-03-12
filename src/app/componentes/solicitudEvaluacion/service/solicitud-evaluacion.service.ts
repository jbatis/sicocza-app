import { inject, Injectable } from '@angular/core';
import { FlujoSolicitudEvaluacion, ISolicitudEvaluacion, NewSolicitudEvaluacion, ResponseSolictudEvaluacion, SolicitudExistente } from '../solicitud-evaluacion.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ComboModel, EstatusTask } from '../../commons/models/combo.model';
import { EstatusFlujo } from '../../commons/enums/estatus.flujo.enum';

export type EntityResponseType = HttpResponse<ResponseSolictudEvaluacion>;
export type EstatusTaskResponseType = HttpResponse<EstatusTask>;

@Injectable({
  providedIn: 'root'
})
export class SolicitudEvaluacionServiceService {

  private apiUrlBase = 'http://localhost:3000';

  private apiBackendUrl = 'http://localhost:8081';


  protected readonly http = inject(HttpClient);

  constructor() { }

  /**
   * Verifica si existe una solicitud por RFC
   * @param rfc 
   * @returns listado de solicitudes.
   */
  public validarSolicitudPorRfc(rfc: string): Observable<SolicitudExistente[]> {
    const url = `${this.apiBackendUrl}/solicitudes/rfc/${rfc}`;
    return this.http.get<SolicitudExistente[]>(url);
  }

  public getFlujoSolicitudEvaluacion(): Observable<FlujoSolicitudEvaluacion[]> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza`;
    return this.http.get<FlujoSolicitudEvaluacion[]>(apiUrl);
  }

  /**
   * Permite obtener las solicitudes de evaluación que se encuentran por programar. 
   * Con los estatus POR ATENDER y REPROGRAMADA.
   * @returns Observable<FlujoSolicitudEvaluacion[]>
   */
  public getFlujoSolicitudEvaluacionPorProgramar(): Observable<FlujoSolicitudEvaluacion[]> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza`;
    const estatusPermitidos = [EstatusFlujo.POR_ATENDER, EstatusFlujo.REPROGRAMADA];
    return this.http.get<FlujoSolicitudEvaluacion[]>(apiUrl).pipe(
      map((tareas) => 
        tareas.filter((t) => 
          t.sp.estatusEvaluacion !== undefined && 
          t.sp.estatusEvaluacion !== null && 
          estatusPermitidos.includes(t.sp.estatusEvaluacion as EstatusFlujo)
        )
      )
    );
  }
  

  public doCreate(solicitudEvaluacion: NewSolicitudEvaluacion): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza`;
    let data = {
      "sp": solicitudEvaluacion
    }
    return this.http.post<ResponseSolictudEvaluacion>(apiUrl, data, { observe: 'response' });
  }

  public getEstatusTask(id: string | undefined): Observable<EstatusTask[]> {
    const apiUrl = `${this.apiBackendUrl}/FlujoControlConfianza/${id}/tasks`;
    return this.http.get<EstatusTask[]>(
      apiUrl
    );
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
}
