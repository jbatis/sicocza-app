import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { FaseTurnadaForm } from '../models/fase-turnada-model';

@Injectable({
  providedIn: 'root'
})
export class FaseTurnadaService {

  private readonly pathService = 'api/v1/turnado-fases';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;


  protected readonly http = inject(HttpClient);

  constructor() {}

  public getEvaluadoresPorTipoYPrueba(tipoFase: string, idTipoPrueba: number): Observable<FaseTurnadaForm[]> {
    const url = `${this.apiUrlBase}/tipo/${tipoFase}/prueba/${idTipoPrueba}`;
    return this.http.get<FaseTurnadaForm[]>(url);
  }

  public doAsignaEvaluadorPrueba(asignadorEvaluador: any): Observable<any> {
    const url = `${this.apiUrlBase}/asigna-evaluador-prueba`;
    return this.http.put(url, asignadorEvaluador);
  }

}
