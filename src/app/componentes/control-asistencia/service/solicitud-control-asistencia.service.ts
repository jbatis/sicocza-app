import { inject, Injectable } from '@angular/core';
import {
  ResponseGenerico,
  ResponseSolictudEvaluacion,
} from '../../solicitudEvaluacion/solicitud-evaluacion.model';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ComboModel, EstatusTask } from '../../commons/models/combo.model';
import {
  IFaseEvaluacionInasistencia,
  IProgramaFaseEvaluacion,
  ISolicitudControlAsistenciaResumen,
} from '../solicitud-control-asistencia.model';

export type EntityResponseType = HttpResponse<ResponseSolictudEvaluacion>;
export type EstatusTaskResponseType = HttpResponse<EstatusTask>;
export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root',
})
export class SolicitudControlAsistenciaService {
  private apiUrlBase = 'http://localhost:3000';

  private apiBackendUrl = 'http://localhost:8081';

  private cambioPruebasSubject = new BehaviorSubject<boolean>(false);

  public cambioPruebas$: Observable<boolean> = this.cambioPruebasSubject.asObservable();

  constructor(private http: HttpClient) {}

  public notificarCambioPruebas(cambio: boolean): void {
    this.cambioPruebasSubject.next(cambio);
  }

  public getAllByFechaInicialFinal(
    fechaEvaluacionInicial: string,
    fechaEvaluacionFinal: string
  ): Observable<ISolicitudControlAsistenciaResumen[]> {
    const apiUrl = `${this.apiBackendUrl}/control-asistencia`;
    const params = new HttpParams()
      .set('fechaEvaluacionInicial', fechaEvaluacionInicial)
      .set('fechaEvaluacionFinal', fechaEvaluacionFinal);
    return this.http.get<ISolicitudControlAsistenciaResumen[]>(apiUrl, {
      params,
    });
  }

  public getAllPruebasEvaluacionByIdSolicitudEstatus(
    idSolicitudEvaluacion: number,
    estatusAsistencia: string
  ): Observable<IProgramaFaseEvaluacion[]> {
    const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/pruebas-evaluacion/${estatusAsistencia}`;
    return this.http.get<IProgramaFaseEvaluacion[]>(apiUrl);
  }

  public getAllByFechaInicialFinalCsv(
    fechaEvaluacionInicial: string,
    fechaEvaluacionFinal: string
  ) {
    const apiUrl = `${this.apiBackendUrl}/control-asistencia/csv`;
    const params = new HttpParams()
      .set('fechaEvaluacionInicial', fechaEvaluacionInicial)
      .set('fechaEvaluacionFinal', fechaEvaluacionFinal);

    return this.http.get(apiUrl, { params, responseType: 'blob' });
  }

  public postValidarCandidato(
    idSolicitudEvaluacion: number,
    formData: FormData
  ): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/validar-candidato`;
    return this.http.post<ResponseSolictudEvaluacion>(apiUrl, formData, {
      observe: 'response',
    });
  }

  public postAsignarAsistencia(
    idSolicitudEvaluacion: number,
    idFaseEvaluacion: number
  ): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/asignar-asistencia/${idFaseEvaluacion}`;
    return this.http.post<any>(apiUrl, { observe: 'response' });
  }

  public postAsignarInasistencia(
    idSolicitudEvaluacion: number,
    idFaseEvaluacion: number,
    faseEvaluacionInasistencia: IFaseEvaluacionInasistencia
  ): Observable<EntityResponseType> {
    const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/asignar-inasistencia/${idFaseEvaluacion}`;
    return this.http.post<any>(apiUrl, faseEvaluacionInasistencia, {
      observe: 'response',
    });
  }

  public getMotivosCancelacion(): Observable<ComboModel[]> {
    const apiUrl = `${this.apiUrlBase}/motivosCancelacion`;
    return this.http.get<any[]>(apiUrl).pipe(
      map((data) =>
        data.map((item) => ({
          value: item.id,
          label: item.motivo,
        }))
      )
    );
  }
}
