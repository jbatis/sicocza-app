import { inject, Injectable } from '@angular/core';
import { ResponseGenerico} from '../../solicitudEvaluacion/solicitud-evaluacion.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IAsignadorEvaluador, IDistribucionPruebasTurnadas, IEvaluadorPrueba, ISolicitudFaseEvaluacion } from '../evaluaciones.models';

export type ResponseGenericoType = HttpResponse<ResponseGenerico>;
export type ResponseListSolicitudFaseEvaluacion = HttpResponse<ISolicitudFaseEvaluacion[]>;
export type ResponseListEvaluadorPrueba = HttpResponse<IEvaluadorPrueba[]>;


@Injectable({
  providedIn: 'root',
})
export class FaseEvaluacionService {

  private pathService = 'api/v1/turnado-prueba';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() {}

  private cambioCifrasSubject = new BehaviorSubject<boolean>(false);
  public cambioCifras$: Observable<boolean> = this.cambioCifrasSubject.asObservable();

  public notificarCambioCifras(cambio: boolean): void {
    this.cambioCifrasSubject.next(cambio);
  }

  private distribucionPruebasTurnadasSubject = new BehaviorSubject<IDistribucionPruebasTurnadas>({});
  public distribucionPruebasTurnadas$: Observable<IDistribucionPruebasTurnadas> = this.distribucionPruebasTurnadasSubject.asObservable();

  /**
   * Permite realizar y/o notificar el listado de la distribucion del listado de las notificaciones.
   * @param distribucionPruebasTurnadas 
   */
  public doNotificaDistribucionPruebasTurnadas(distribucionPruebasTurnadas: IDistribucionPruebasTurnadas) {
    this.distribucionPruebasTurnadasSubject.next(distribucionPruebasTurnadas);
  }

  public getEvaluacionesPorPruebaTurnar(idTipoPrueba: number): Observable<ResponseListSolicitudFaseEvaluacion> {
    const apiUrl = `${this.apiUrlBase}/`;
    return this.http.get<ISolicitudFaseEvaluacion[]>(apiUrl, {
      params: { idTipoPrueba: idTipoPrueba.toString() }, observe: 'response'
    });
  }

  public getEvaluadoresPorPruebaTurnar(idTipoPrueba: number): Observable<ResponseListEvaluadorPrueba> {
    const apiUrl = `${this.apiUrlBase}/evaluadores`;
    return this.http.get<IEvaluadorPrueba[]>(apiUrl, {
      params: { idTipoPrueba: idTipoPrueba.toString() }, observe: 'response'
    });
  }

  public doAsignaEvaluadorPrueba(asignadorEvaluador:IAsignadorEvaluador): Observable<ResponseGenericoType> {
    const apiUrl = `${this.apiUrlBase}/asigna-evaluador-prueba`;
    return this.http.put<ResponseGenerico>(apiUrl, asignadorEvaluador, { observe: 'response' });
  }
}
