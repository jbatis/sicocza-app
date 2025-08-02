import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { FaseTurnadaForm } from '../models/fase-turnada-model';

@Injectable({
  providedIn: 'root'
})
export class FaseTurnadaService {

  private readonly pathService = '/api/fase-turnada';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;


  protected readonly http = inject(HttpClient);

  constructor() {}

  public getEvaluadoresPorTipoYPrueba(tipoFase: string, prueba: string): Observable<FaseTurnadaForm[]> {
    const url = `${this.apiUrlBase}/tipo/${tipoFase}/prueba/${prueba}`;
    return this.http.get<FaseTurnadaForm[]>(url);
  }

}
