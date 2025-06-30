import { Injectable } from '@angular/core';
import { ResponseGenerico } from '../../solicitudEvaluacion/solicitud-evaluacion.model';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ComboModel } from '../../commons/models/combo.model';
import { IFaseEvaluacionInasistencia, IFaseEvaluacionInasistenciaV2, IProgramaFaseEvaluacion, ISolicitudControlAsistenciaResumenV2, ITablaRecepcionAsistencia, ITrValidarCandidato, IValidarCandidato
} from '../solicitud-control-asistencia.model';
import { environment } from '../../../../environments/environment';
import { AsistenciaFasesEnum, TiposInasistencia } from '../../commons/enums/estatus.asistencia.fases.enums';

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
   * 
   * @param formData 
   * @returns 
   */
  public postValidarCandidato(formData: FormData): Observable<any> {
    const apiUrl = `${this.apiUrlBase}/guardarValidaCandidato`;
    return this.http.post<any>(apiUrl,formData,{ observe: 'response' });
  }

  /**
   * Funcion para cargar la informacion de las tablas de recepcion
   * @param idSolicitudEvaluacion 
   * @returns 
   */
  public getTablasRecepcionAsistencia(idSolicitudEvaluacion: number): Observable <ITablaRecepcionAsistencia[]>{
    const apiUrl = `${this.apiUrlBase}/poblarTablasRecepcionAsistencia`;
    const params = new HttpParams()
      .set('idSolicitudEvaluacion', idSolicitudEvaluacion);
    return this.http.get<ITablaRecepcionAsistencia[]>(apiUrl,{ params });
  }

    /**
   * Funcion para actualizar el estatus de la fase de evaluacion a Asistencia
   * @param idSolicitudEvaluacion 
   * @param idFaseEvaluacion 
   * @returns 
   */
    public postAsignarAsistenciaV2(
      idSolicitudEvaluacion: number,
      idFaseEvaluacion: number
    ): Observable<any> {
      const apiUrl = `${this.apiUrlBase}/asignarAsistencia`;
      /* const apiUrl = `${this.apiBackendUrl}/control-asistencia/${idSolicitudEvaluacion}/asignar-asistencia/${idFaseEvaluacion}`; */
      const params = new HttpParams()
        .set('idSolicitudEvaluacion', idSolicitudEvaluacion)
        .set('idFaseEvaluacion', idFaseEvaluacion)
        .set('idRegistroAsistencia', AsistenciaFasesEnum.ASISTENCIA);
      return this.http.post<any>(apiUrl,params, { observe: 'response' });
    }
  

    public postAsignarInasistenciaV2(
      iFaseEvaluacionInasistencia: IFaseEvaluacionInasistenciaV2
    ): Observable<any> {
      const apiUrl = `${this.apiUrlBase}/guardarInasistenciaFaseEvaluacion`;
      return this.http.post<any>(apiUrl,iFaseEvaluacionInasistencia, {
        observe: 'response',
      });
    }

    /**
     * Consultar inasistencia
     * @param idFaseEvaluacion 
     * @returns 
     */
    public getInasistenciaById(
      idFaseEvaluacion: number,
    ): Observable<IFaseEvaluacionInasistenciaV2> {
      const apiUrl = `${this.apiUrlBase}/consultarInasistencia`;
      const params = new HttpParams()
      .set('idFaseEvaluacion', idFaseEvaluacion);
      return this.http.get<IFaseEvaluacionInasistenciaV2>(apiUrl,{params});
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
