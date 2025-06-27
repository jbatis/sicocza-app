import { Injectable } from '@angular/core';
import { ResponseGenerico } from '../../solicitudEvaluacion/solicitud-evaluacion.model';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ComboModel } from '../../commons/models/combo.model';
import { IFaseEvaluacionInasistencia, IProgramaFaseEvaluacion, ISolicitudControlAsistenciaResumenV2, ITrValidarCandidato, IValidarCandidato
} from '../solicitud-control-asistencia.model';
import { environment } from '../../../../environments/environment';

export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root',
})
export class SolicitudControlAsistenciaService {
  // http://localhost:8080/siec-service/api/v1/control-asistencia/programadasPorPeriodo
  // contextBackendUrl: 'siec-service'
  private pathService = 'api/v1/control-asistencia';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;
  private cambioPruebasSubject = new BehaviorSubject<boolean>(false);

  public cambioPruebas$: Observable<boolean> = this.cambioPruebasSubject.asObservable();

  constructor(private http: HttpClient) {}

  public notificarCambioPruebas(cambio: boolean): void {
    this.cambioPruebasSubject.next(cambio);
  }

  /**
   * Funcion para consultar las evaluaciones programadas en el periodo seleccionado
   * @param fechaEvaluacionInicial 
   * @param fechaEvaluacionFinal 
   * @returns 
   */
  public getAllByFechaInicialFinal( fechaEvaluacionInicial: string, fechaEvaluacionFinal: string 
    ): Observable<ISolicitudControlAsistenciaResumenV2[]> {
    const apiUrl = `${this.apiUrlBase}/programadasPorPeriodo`;
    const params = new HttpParams()
      .set('fechaEvaluacionInicial', fechaEvaluacionInicial)
      .set('fechaEvaluacionFinal', fechaEvaluacionFinal);
    return this.http.get<ISolicitudControlAsistenciaResumenV2[]>(apiUrl, {
      params,
    });
  }


  /**
   * Funcion para obtener la informacion del Candidcato de la solicitud a validar
   * @param IdSolicitudEvaluacion 
   * @returns 
   */
  public getDatosSolicitudById(IdSolicitudEvaluacion: number): Observable<IValidarCandidato>{
    const apiUrl = `${this.apiUrlBase}/detalleSolicitud`;
    const params = new HttpParams()
      .set('idSolicitudEvaluacion', IdSolicitudEvaluacion);
    return this.http.get<IValidarCandidato>(apiUrl, {
      params,
    });
  }

  /**
   * Funcion para guardar la información al momento de validar al candidato
   * @param iTrValidarCandidato 
   * @returns 
   */
  public postValidarCandidatoV2(iTrValidarCandidato: ITrValidarCandidato): Observable<any> {
    const apiUrl = `${this.apiUrlBase}/guardarValidaCandidato`;
    /* const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/validar-candidato`; */
    console.log(apiUrl)
    return this.http.post<any>(apiUrl, iTrValidarCandidato, {
      observe: 'response',
    });
  }

  public getAllPruebasEvaluacionByIdSolicitudEstatus(
    idSolicitudEvaluacion: number,
    estatusAsistencia: string
  ): Observable<IProgramaFaseEvaluacion[]> {
    const apiUrl = `${this.apiUrlBase}/control-asistencia/${idSolicitudEvaluacion}/pruebas-evaluacion/${estatusAsistencia}`;
    /* const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/pruebas-evaluacion/${estatusAsistencia}`; */
    return this.http.get<IProgramaFaseEvaluacion[]>(apiUrl);
  }

  public getAllByFechaInicialFinalCsv(
    fechaEvaluacionInicial: string,
    fechaEvaluacionFinal: string
  ) {
    const apiUrl = `${this.apiUrlBase}/control-asistencia/csv`;
    /* const apiUrl = `${this.apiBackendUrl}/control-asistencia/csv`; */
    const params = new HttpParams()
      .set('fechaEvaluacionInicial', fechaEvaluacionInicial)
      .set('fechaEvaluacionFinal', fechaEvaluacionFinal);

    return this.http.get(apiUrl, { params, responseType: 'blob' });
  }

  public postValidarCandidato(
    idSolicitudEvaluacion: number,
    formData: FormData
  ): Observable<any> {
    const apiUrl = `${this.apiUrlBase}/control-asistencia/${idSolicitudEvaluacion}/validar-candidato`;
    /* const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/validar-candidato`; */
    return this.http.post<any>(apiUrl, formData, {
      observe: 'response',
    });
  }

  public postAsignarAsistencia(
    idSolicitudEvaluacion: number,
    idFaseEvaluacion: number
  ): Observable<any> {
    const apiUrl = `${this.apiUrlBase}/control-asistencia/${idSolicitudEvaluacion}/asignar-asistencia/${idFaseEvaluacion}`;
    /* const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/asignar-asistencia/${idFaseEvaluacion}`; */
    return this.http.post<any>(apiUrl, { observe: 'response' });
  }

  public postAsignarInasistencia(
    idSolicitudEvaluacion: number,
    idFaseEvaluacion: number,
    faseEvaluacionInasistencia: IFaseEvaluacionInasistencia
  ): Observable<any> {
    const apiUrl = `${this.apiUrlBase}/control-asistencia/${idSolicitudEvaluacion}/asignar-inasistencia/${idFaseEvaluacion}`;
    /* const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/asignar-inasistencia/${idFaseEvaluacion}`; */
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
