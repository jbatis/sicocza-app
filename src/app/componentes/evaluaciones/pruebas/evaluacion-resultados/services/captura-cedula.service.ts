import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CapturaCedulaDetalleRecord } from '../models/evaluacion-resultados.model';
import { Observable } from 'rxjs';
import { TipoFaseTurnadoEnum } from '../../../../commons/enums/tipo-fase-turnado.enum';

@Injectable({
  providedIn: 'root'
})
export class CapturaCedulaService {

  private readonly pathService = 'api/v1/captura-cedula';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  /**
   * Obtiene el detalle de captura de cédula por revisor
   * @param prueba - Tipo de prueba
   * @param tipoFaseTurnado - Tipo de fase de turnado
   * @returns Observable con la lista de detalles de captura de cédula
   */
  public getCapturaCedulaDetallePorRevisor(idTipoPrueba: number, tipoFaseTurnado: TipoFaseTurnadoEnum | null): 
  Observable<CapturaCedulaDetalleRecord[]> {
    const params = new HttpParams()
      .set('idTipoPrueba', idTipoPrueba)
      .set('tipoFaseTurnado', tipoFaseTurnado !== null ? tipoFaseTurnado.toString() : '');
    return this.http.get<CapturaCedulaDetalleRecord[]>(
      `${this.apiUrlBase}/detalle-por-revisor`,
      { params }
    );
  }


}
