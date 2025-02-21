import { inject, Injectable } from '@angular/core';
import { ISolicitudEvaluacion, NewSolicitudEvaluacion } from '../solicitud-evaluacion.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ComboModel } from '../../commons/models/combo.model';

export type EntityResponseType = HttpResponse<ISolicitudEvaluacion>;


@Injectable({
  providedIn: 'root'
})
export class SolicitudEvaluacionServiceService {

  private apiUrlBase = 'http://localhost:3000';


  protected readonly http = inject(HttpClient);

  protected resourceUrl = 'api';

  constructor() { }

  public doCreate(solicitudEvaluacion: NewSolicitudEvaluacion): Observable<EntityResponseType> {
    return this.http.post<ISolicitudEvaluacion>(this.resourceUrl, solicitudEvaluacion, { observe: 'response' });
  }

  public getInstituciones(): Observable<ComboModel[]> {
    const apiUrl = `${this.apiUrlBase}/instituciones`;
    return this.http.get<any[]>(apiUrl).pipe(
      map(data =>
        data.map(item => ({
          value: item.id,
          label: item.ds_dependencia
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

}
