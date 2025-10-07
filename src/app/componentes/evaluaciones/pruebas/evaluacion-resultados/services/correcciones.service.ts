import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CorreccionCreateRequest, CorreccionResponse } from '../models/correcciones.models';
import { FaseEvaluacionEnum } from '../../../../commons/enums/fase-evaluacion.enum';
import { environment } from '../../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CorreccionesService {
  private http = inject(HttpClient);
  private readonly pathService = 'api/v1/correcciones';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  /**
   * Crea una nueva corrección.
   * @param payload 
   * @returns CorreccionResponse
   */
  public crear(payload: CorreccionCreateRequest): Observable<CorreccionResponse> {
    return this.http.post<CorreccionResponse>(`${this.apiUrlBase}`, payload);
  }

  /**
   * Lista las correcciones por prueba.
   * @param tipo 
   * @param idPrueba 
   * @returns CorreccionResponse[]
   */
  public listarPorPrueba(tipo: FaseEvaluacionEnum, idPrueba: number): Observable<CorreccionResponse[]> {
    return this.http.get<CorreccionResponse[]>(`${this.apiUrlBase}/prueba/${tipo}/${idPrueba}`);
  }
}
