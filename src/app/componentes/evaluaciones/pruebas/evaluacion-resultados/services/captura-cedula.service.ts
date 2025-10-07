import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CapturaCedulaAutorizadorRecord, CapturaCedulaDetalleRecord, CapturaCedulaRecord, CapturaCedulaRevisorRecord, CedulaData, TipoCedulaProcesar } from '../models/evaluacion-resultados.model';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { TipoFaseTurnadoEnum } from '../../../../commons/enums/tipo-fase-turnado.enum';
import { ESTATUS_CAPTURA, ESTATUS_CONCLUIDA, ESTATUS_CORRECCION, ESTATUS_REVISION, ESTATUS_SUPERVISION, FlujoCapturaCedula, ResultadoEvaluacionDTO } from '../models/flujos-captura-cedula.model';
import { FaseEvaluacionEnum } from '../../../../commons/enums/fase-evaluacion.enum';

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

  private isConfiguradaAlertaRiesgoSubject = new BehaviorSubject<boolean>(false);
  public isConfiguradaAlertaRiesgo$ = this.isConfiguradaAlertaRiesgoSubject.asObservable();

  public setIsConfiguradaAlertaRiesgo(value: boolean): void {
    this.isConfiguradaAlertaRiesgoSubject.next(value);
  }

  /**
   * Consulta el resultado de evaluación para una solicitud y fase específica.
   * @param idSolicitud Identificador de la solicitud
   * @param fase Fase de evaluación (enum FaseEvaluacionEnum)
   */
  public getResultadoEvaluacion(idSolicitud: number, fase: FaseEvaluacionEnum): Observable<ResultadoEvaluacionDTO> {
    const url = `${this.apiUrlBase}/resultado-evaluacion`;
    const params = { idSolicitud: idSolicitud.toString(), fase };
    return this.http.get<ResultadoEvaluacionDTO>(url, { params });
  }

  /**
   * Flujo de estados de captura de cédula
   */
  private static ESTATUS_FLUJO_CAPTURA_CEDULA: FlujoCapturaCedula[] = [
    { actual: ESTATUS_CAPTURA, destino: ESTATUS_REVISION, icon: 'bi-pencil-square' },
    { actual: ESTATUS_REVISION, destino: ESTATUS_SUPERVISION, icon: 'bi-arrow-right-square' },
    { actual: ESTATUS_REVISION, destino: ESTATUS_CORRECCION, icon: 'bi-arrow-left-square' },
    { actual: ESTATUS_CORRECCION, destino: ESTATUS_REVISION, icon: 'bi-arrow-left-square' },
    { actual: ESTATUS_SUPERVISION, destino: ESTATUS_REVISION, icon: 'bi-arrow-left-square' },
    { actual: ESTATUS_SUPERVISION, destino: ESTATUS_CONCLUIDA, icon: 'bi-check2-square' },
  ]

  /**
   * permite obtener todos los posibes flujos en base al estado actual y rol del usuario
   * @param estatusActua
   * @param estatusCedula 
   * @returns estatus finales
   */
  public getFlujoAcciones(estatusActual: TipoCedulaProcesar): FlujoCapturaCedula[] {
    return CapturaCedulaService.ESTATUS_FLUJO_CAPTURA_CEDULA.filter(item => item.actual.value === estatusActual)
  }

  /**
   * Permite actualizar el estatus de una captura de cédula
   * @param idCapturaCedula 
   * @param estatus 
   * @returns true si se actualizó correctamente, false en caso contrario
   */
  public doActualizarEstatus(idCapturaCedula: number, estatus: TipoCedulaProcesar): 
  Observable<boolean> {
    const params = new HttpParams()
      .set('idCapturaCedula', idCapturaCedula)
      .set('estatus', estatus);
    return this.http.put<boolean>(`${this.apiUrlBase}/actualizar-estatus`, null, { params })
      .pipe(
        // 200 sin body, normaliza a false
        map(res => res === true)
      );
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
