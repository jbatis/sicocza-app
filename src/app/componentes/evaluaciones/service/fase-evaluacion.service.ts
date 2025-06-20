import { inject, Injectable } from '@angular/core';
import {
  IAsignadorEvaluador,
  IResumenSolicitudFaseEvaluacion,
  ISolicitudFaseEvaluacion,
  ResponseGenerico} from '../../solicitudEvaluacion/solicitud-evaluacion.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ComboModel } from '../../commons/models/combo.model';

export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root',
})
export class FaseEvaluacionService {
  private apiUrlBase = 'http://localhost:3000';

  private apiBackendUrl = 'http://localhost:8081';

  protected readonly http = inject(HttpClient);

  constructor() {}

  private cambioCifrasSubject = new BehaviorSubject<boolean>(false);

  public cambioCifras$: Observable<boolean> = this.cambioCifrasSubject.asObservable();

  public notificarCambioCifras(cambio: boolean): void {
    this.cambioCifrasSubject.next(cambio);
  }

  public getFaseEvaluacion(
    idFaseEvaluacion: number
  ): Observable<ISolicitudFaseEvaluacion> {
    const apiUrl = `${this.apiBackendUrl}/fases-evaluacion/${idFaseEvaluacion}`;
    return this.http.get<ISolicitudFaseEvaluacion>(apiUrl);
  }

  public getResumenFaseEvaluacion(faseEvaluacion: string): Observable<IResumenSolicitudFaseEvaluacion> {
    const apiUrl = `${this.apiBackendUrl}/fases-evaluacion/resumen/${faseEvaluacion}`;
    return this.http.get<IResumenSolicitudFaseEvaluacion>(apiUrl);
  }

  public getByEstatusFaseEvaluacion(
    estatus: string,
    faseEvaluacion: string
  ): Observable<ISolicitudFaseEvaluacion[]> {
    const apiUrl = `${this.apiBackendUrl}/fases-evaluacion/estatus/${estatus}/faseEvaluacion/${faseEvaluacion}`;
    return this.http.get<ISolicitudFaseEvaluacion[]>(apiUrl);
  }

  public getByEstatusFaseEvaluacionCsv(estatus: string, fase: string) {
    const apiUrl = `${this.apiBackendUrl}/fases-evaluacion/estatus/${estatus}/faseEvaluacion/${fase}/csv`;
    return this.http.get(apiUrl, { responseType: 'blob' });
  }

  public postAsignarEvaluador(asignadorEvaluador: IAsignadorEvaluador): Observable<any> {
    const apiUrl = `${this.apiBackendUrl}/fases-evaluacion/asignar-evaluador`;
    return this.http.post<any>(apiUrl, asignadorEvaluador, { observe: 'response' });
  }

  public postReasignarEvaluador(asignadorEvaluador: IAsignadorEvaluador): Observable<any> {
    const apiUrl = `${this.apiBackendUrl}/fases-evaluacion/reasignar-evaluador`;
    return this.http.post<any>(apiUrl, asignadorEvaluador, { observe: 'response' });
  }

  public getEvaluadores(evaluacion: string): Observable<ComboModel[]> {
    const apiUrl = `${this.apiUrlBase}/evaluadores`;
    return this.http.get<any[]>(apiUrl).pipe(
      map(items => items.filter(item => item.faseEvaluacion === evaluacion.toUpperCase())),
      map((data) =>
        data.map((item) => ({
          value: item.id,
          label: item.evaluador,
        }))
      )
    );
  }
}
