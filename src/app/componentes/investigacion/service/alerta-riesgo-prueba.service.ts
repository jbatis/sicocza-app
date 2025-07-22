import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { AlertaRiesgoPruebaRecord, FaseEvaluacionDetalleRecord, IAlertaRiesgoPrueba } from '../../commons/models/alerta-riesgo.model';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AlertaRiesgoPruebaService {

  private pathService = 'api/v1/alerta-riesgo-prueba';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  private evaluacionDetalleSubject = new BehaviorSubject<FaseEvaluacionDetalleRecord>({} as FaseEvaluacionDetalleRecord);
  public evaluacionDetalleSubscriber$: Observable<FaseEvaluacionDetalleRecord> = this.evaluacionDetalleSubject.asObservable();

  constructor(private http: HttpClient) {}

  public doNotificaEvaluacionDetalle(distribucion: FaseEvaluacionDetalleRecord) {
    this.evaluacionDetalleSubject.next(distribucion);
  }

  // POST /guardar-lista
  public guardarListaAlertas(alertas: AlertaRiesgoPruebaRecord[]): Observable<AlertaRiesgoPruebaRecord[]> {
    return this.http.post<AlertaRiesgoPruebaRecord[]>(`${this.apiUrlBase}/guardar-lista`, alertas);
  }

  // GET /solicitud/{idSolicitudEvaluacion}
  public getAllByIdSolicitudEvaluacion(idSolicitudEvaluacion: number): Observable<AlertaRiesgoPruebaRecord[]> {
    return this.http.get<AlertaRiesgoPruebaRecord[]>(`${this.apiUrlBase}/solicitud/${idSolicitudEvaluacion}`);
  }

  // POST /
  public guardarAlerta(alerta: IAlertaRiesgoPrueba): Observable<any> {
    return this.http.post<any>(`${this.apiUrlBase}`, alerta);
  }

  // GET /{idAlertaRiesgoPrueba}
  public getById(idAlertaRiesgoPrueba: number): Observable<AlertaRiesgoPruebaRecord> {
    return this.http.get<AlertaRiesgoPruebaRecord>(`${this.apiUrlBase}/${idAlertaRiesgoPrueba}`);
  }

  // GET /por-solicitud?idSolicitudEvaluacion=...
  public getPorSolicitud(idSolicitudEvaluacion: number): Observable<AlertaRiesgoPruebaRecord[]> {
    const params = new HttpParams().set('idSolicitudEvaluacion', idSolicitudEvaluacion);
    return this.http.get<AlertaRiesgoPruebaRecord[]>(`${this.apiUrlBase}/por-solicitud`, { params });
  }

  // GET /detalle-fases?faseEvaluacion=...
  public getFasesEvaluacionDetallePorFaseYEvaluador(faseEvaluacion: string): Observable<FaseEvaluacionDetalleRecord[]> {
    const params = new HttpParams().set('faseEvaluacion', faseEvaluacion);
    return this.http.get<FaseEvaluacionDetalleRecord[]>(`${this.apiUrlBase}/detalle-fases`, { params });
  }

}