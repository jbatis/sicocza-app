import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CapturaCedulaAutorizadorRecord, CapturaCedulaDetalleRecord, CapturaCedulaRecord, CapturaCedulaRevisorRecord, CedulaData } from '../models/evaluacion-resultados.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { TipoFaseTurnadoEnum } from '../../../../commons/enums/tipo-fase-turnado.enum';

@Injectable({
  providedIn: 'root'
})
export class CapturaCedulaService {

  private readonly pathService = 'api/v1/captura-cedula';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  private cedulaDataSubject = new BehaviorSubject<CedulaData | null>(null);
  public cedulaData$: Observable<CedulaData | null> = this.cedulaDataSubject.asObservable();

  public setCedulaData(data: CedulaData): void {
    this.cedulaDataSubject.next(data);
  }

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

  /**
   * Obtiene el listado de captura de cédula por prueba
   * @param idTipoPrueba - ID del tipo de prueba
   * @returns Observable con la lista de registros de captura de cédula
   */
  public getCapturaCedulaListadoPorPrueba(idTipoPrueba: number): Observable<CapturaCedulaRecord[]> {
    const params = new HttpParams().set('idTipoPrueba', idTipoPrueba);
    return this.http.get<CapturaCedulaRecord[]>(
      `${this.apiUrlBase}/listado-captura-cedula`,
      { params }
    );
  }

  /**
   * Obtiene el listado de captura de cédula por revisor para una prueba específica
   * @param idTipoPrueba - ID del tipo de prueba
   * @returns Observable con la lista de registros de captura de cédula por revisor
   */
  public getCapturaCedulaListadoRevisorPorPrueba(idTipoPrueba: number): Observable<CapturaCedulaRevisorRecord[]> {
    const params = new HttpParams().set('idTipoPrueba', idTipoPrueba);
    return this.http.get<CapturaCedulaRevisorRecord[]>(
      `${this.apiUrlBase}/listado-revisor-cedula`,
      { params }
    );
  }

  /**
   * Obtiene el listado de captura de cédula por autorizador para una prueba específica
   * @param idTipoPrueba - ID del tipo de prueba
   * @returns Observable con la lista de registros de captura de cédula por autorizador
   */
  public getCapturaCedulaListadoAutorizadorPorPrueba(idTipoPrueba: number): Observable<CapturaCedulaAutorizadorRecord[]> {
    const params = new HttpParams().set('idTipoPrueba', idTipoPrueba);
    return this.http.get<CapturaCedulaAutorizadorRecord[]>(
      `${this.apiUrlBase}/listado-autorizador-cedula`,
      { params }
    );
  }

}
