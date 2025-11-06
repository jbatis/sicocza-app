import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { IAntecedentesDatosCandidatoDetail, IInvestigacionAntecedentes, IInvestigacionesEvaluacionResumen } from '../models/investigacion-antecedentes.model';
import { Observable } from 'rxjs';
import { ResponseGenerico } from '../../solicitudEvaluacion/solicitud-evaluacion.model';

export type ResponseListInvestigacionesEvaluacionResumen = HttpResponse<IInvestigacionesEvaluacionResumen[]>;
export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root'
})
export class CapturaInvestigacionService {
  
  private pathService = 'api/v1/captura-investigacion-antecedentes';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  public getResumenInvestigaciones(): Observable<ResponseListInvestigacionesEvaluacionResumen> {
    const apiUrl = `${this.apiUrlBase}`;
    return this.http.get<IInvestigacionesEvaluacionResumen[]>(apiUrl, { observe: 'response'});
  }

  public getAntecedentesDatosCandidatoDetail(idSolicitudEvaluacion: any): Observable<IAntecedentesDatosCandidatoDetail> {
    const apiUrl = `${this.apiUrlBase}/getDatosCandidado`;
    const params = new HttpParams().set('id', idSolicitudEvaluacion);
    return this.http.get<IAntecedentesDatosCandidatoDetail>(apiUrl, { params });
  }

  public doSaveInvestigacionAntecedentes(formData: FormData): Observable<ResponseGenericoType> {
    const apiUrl = `${this.apiUrlBase}`;
    return this.http.post<ResponseGenerico>(apiUrl, formData, { observe: 'response' });
  }

  public getInvestigacionAntecedente(idInvestigacionAntecedente: number): Observable<IInvestigacionAntecedentes> {
    const apiUrl = `${this.apiUrlBase}/getInvestigacionAntecedente`;
    const params = new HttpParams().set('idInvestigacionAntecedente', idInvestigacionAntecedente);
    return this.http.get<IInvestigacionAntecedentes>(apiUrl, { params });
  }

  public getInvestigacionAntecedentes(idSolicitudEvaluacion: number): Observable<IInvestigacionAntecedentes> {
    const apiUrl = `${this.apiUrlBase}/getInvestigacionAntecedentes`;
    const params = new HttpParams().set('idSolicitudEvaluacion', idSolicitudEvaluacion);
    return this.http.get<IInvestigacionAntecedentes>(apiUrl, { params });
  }

  public verDocumento(idDocumento: number): Observable<HttpResponse<Blob>> {
      return this.http.get(`${this.apiUrlBase}/documentos/${idDocumento}/ver`, {
        responseType: 'blob',
        observe: 'response'
      });
  }

}
