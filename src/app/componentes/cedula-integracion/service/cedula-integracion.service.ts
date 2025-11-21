import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, catchError, Observable, throwError } from 'rxjs';
import { AutorizadorCedulaIntegracion, DataidIntegracionCedulaCommon, ElaboracionCedulaIntegracion, ESTATUS_CEDULA_INTEGRACION_AUTORIZACION, ESTATUS_CEDULA_INTEGRACION_CONCLUIDA, ESTATUS_CEDULA_INTEGRACION_ELABORACION, ESTATUS_CEDULA_INTEGRACION_PENDIENTE, ESTATUS_CEDULA_INTEGRACION_REVISION, ESTATUS_CEDULA_INTEGRACION_VALIDACION, EstatusCedulaIntegracion, EstatusIntegracion, FlujoCapturaCedulaIntegracion, IDetalleTurnadoIntegracionCedula, IntegracionCedulaResumen, RevisionCedulaIntegracion, ValidacionCedulaIntegracion } from '../models/cedula-integracion.model';
import { TipoFaseTurnadoEnum } from '../../commons/enums/tipo-fase-turnado.enum';
import { FaseTurnadaForm } from '../../turnado-fase/models/fase-turnada-model';
import { IAsignadorEvaluador } from '../../evaluaciones/evaluaciones.models';
import { ResponseGenerico } from '../../solicitudEvaluacion/solicitud-evaluacion.model';
import { joinUrl } from '../../commons/service/functions-commons';

// tipos permitidos para mayor seguridad
export const ORIGENES = ['integracion', 'revision', 'autorizacion', 'validacion'] as const;
export type Origen = typeof ORIGENES[number];
export const INTEGRACION = ORIGENES[0];
export const REVISION = ORIGENES[1];
export const AUTORIZACION = ORIGENES[2];
export const VALIDACION = ORIGENES[3];

// alias para mayor claridad
export type Id = number;

// definición de columnas para tablas
export type ColumnDef<T> = {
  header: string;
  accessor: (row: T) => unknown;
  width?: string;
};

const nombreCompleto = (r: IntegracionCedulaResumen) =>
  `${r.nombre ?? ''} ${r.apellidoPaterno ?? ''} ${r.apellidoMaterno ?? ''}`
    .replace(/\s+/g, ' ')
    .trim() || '—';

export const COLUMNS_BY_ORIGEN_TURNADO: Record<Origen, ColumnDef<IntegracionCedulaResumen>[]> = {
  integracion: [
    //{ header: 'ID', accessor: r => r.idIntegracionCedula ?? '—' },
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Motivo Evaluación', accessor: r => r.motivoEvaluacion ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Número Documento', accessor: r => r.numeroDocumento ?? '—' },
    {
      header: 'Solicitante',
      accessor: r =>
        `${r.nombreSolicitante ?? ''} ${r.apellidoPaternoSolicitante ?? ''} ${r.apellidoMaternoSolicitante ?? ''}`
          .replace(/\s+/g, ' ')
          .trim() || '—',
    },
  ],
  revision: [
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Fecha máxima cierre', accessor: r => r.fechaMaximaCierre ?? '—' },
    { header: 'Supervisor Integración', accessor: r => r.revisorCedula?.label ?? '—' },
  ],
  autorizacion: [
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Fecha máxima cierre', accessor: r => r.fechaMaximaCierre ?? '—' },
    { header: 'Autorizador Integración', accessor: r => r.autorizadorCedula?.label ?? '—' },
  ],
  validacion: [
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Fecha máxima cierre', accessor: r => r.fechaMaximaCierre ?? '—' },
    { header: 'Validación Proceso', accessor: r => r.validadorCedula?.label ?? '—' },
  ],
} as const;


export const COLUMNS_BY_ORIGEN_RETURNADO: Record<Origen, ColumnDef<IntegracionCedulaResumen>[]> = {
  integracion: [
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Motivo Evaluación', accessor: r => r.motivoEvaluacion ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Número de Documento', accessor: r => r.numeroDocumento ?? '—' },
    { header: 'Solicitante', accessor: r => r.nombreSolicitante ?? '—' },
    { header: 'Integrador', accessor: r => r.elaboracionCedula?.label ?? '—' },
  ],
  revision: [
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Fecha máxima cierre', accessor: r => r.fechaMaximaCierre ?? '—' },
    { header: 'Supervisor Integración', accessor: r => r.revisorCedula?.label ?? '—' },
  ],
  autorizacion: [
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Fecha máxima cierre', accessor: r => r.fechaMaximaCierre ?? '—' },
    { header: 'Autorizador de Integración', accessor: r => r.autorizadorCedula?.label ?? '—' },
  ],
  validacion: [
    { header: 'Nombre', accessor: r => nombreCompleto(r) },
    { header: 'RFC', accessor: r => r.rfc ?? '—' },
    { header: 'Fecha máxima evaluación', accessor: r => r.fechaMaximaEvaluacion ?? '—' },
    { header: 'Fecha máxima cierre', accessor: r => r.fechaMaximaCierre ?? '—' },
    { header: 'Validador del Proceso', accessor: r => r.validadorCedula?.label ?? '—' },
  ],
} as const;


export type ResponseListTurnadores = HttpResponse<FaseTurnadaForm[]>;
export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root'
})
export class CedulaIntegracionService {

  /**
   * Servicio para obtener información común de la aplicación
   */
  private pathService = 'api/v1/integracion-cedulas/turnado';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  private pathServiceBase = 'api/v1/integracion-cedulas';

  private baseUrl(): string {
    return joinUrl(environment.apiBackendUrl, environment.contextBackendUrl, this.pathServiceBase);
  }

  protected readonly http = inject(HttpClient);

  private distribucionPruebasTurnadasSubject = new BehaviorSubject<IDetalleTurnadoIntegracionCedula>({});
  public distribucionPruebasTurnadas$: Observable<IDetalleTurnadoIntegracionCedula> = this.distribucionPruebasTurnadasSubject.asObservable();

  /**
   * Permite realizar y/o notificar el listado de la distribucion del listado de las notificaciones.
   * @param distribucionPruebasTurnadas 
   */
  public doNotificaDistribucionPruebasTurnadas(distribucionPruebasTurnadas: IDetalleTurnadoIntegracionCedula) {
    this.distribucionPruebasTurnadasSubject.next(distribucionPruebasTurnadas);
  }

  private cambioCifrasSubject = new BehaviorSubject<boolean>(false);
  public cambioCifras$: Observable<boolean> = this.cambioCifrasSubject.asObservable();

  /**
   * Notifica un cambio en las cifras.
   * @param cambio Indica si hubo un cambio en las cifras.
   */
  public notificarCambioCifras(cambio: boolean): void {
    this.cambioCifrasSubject.next(cambio);
  }

  private idIntegracionCedulaSubject = new BehaviorSubject<DataidIntegracionCedulaCommon | null>(null);
  public dataidIntegracion$: Observable<DataidIntegracionCedulaCommon | null> = this.idIntegracionCedulaSubject.asObservable();

  /**
   * Notifica los datos de la cédula de integración seleccionada.
   * @param dataidIntegracion detalla dos campos: idIntegracionCedula e idSolicitudEvaluacion
   */
  public setDataidIntegracion(dataidIntegracion: DataidIntegracionCedulaCommon | null): void {
    this.idIntegracionCedulaSubject.next(dataidIntegracion);
  }

  constructor() { }

  /**
   * Flujo de estados de captura de cédula
   */
  private static ESTATUS_FLUJO_CAPTURA_CEDULA_INTEGRACION: FlujoCapturaCedulaIntegracion[] = [
    { actual: ESTATUS_CEDULA_INTEGRACION_PENDIENTE, destino: ESTATUS_CEDULA_INTEGRACION_PENDIENTE, icon: 'bi-pencil-square'},
    { actual: ESTATUS_CEDULA_INTEGRACION_PENDIENTE, destino: ESTATUS_CEDULA_INTEGRACION_REVISION, icon: 'bi-pencil-square' },
    { actual: ESTATUS_CEDULA_INTEGRACION_ELABORACION, destino: ESTATUS_CEDULA_INTEGRACION_REVISION, icon: 'bi-arrow-right-square' },
    { actual: ESTATUS_CEDULA_INTEGRACION_REVISION, destino: ESTATUS_CEDULA_INTEGRACION_ELABORACION, icon: 'bi-arrow-left-square' },
    { actual: ESTATUS_CEDULA_INTEGRACION_REVISION, destino: ESTATUS_CEDULA_INTEGRACION_AUTORIZACION, icon: 'bi-arrow-right-square' },
    { actual: ESTATUS_CEDULA_INTEGRACION_AUTORIZACION, destino: ESTATUS_CEDULA_INTEGRACION_REVISION, icon: 'bi-arrow-left-square' },
    { actual: ESTATUS_CEDULA_INTEGRACION_AUTORIZACION, destino: ESTATUS_CEDULA_INTEGRACION_VALIDACION, icon: 'bi-arrow-right-square' },
    { actual: ESTATUS_CEDULA_INTEGRACION_VALIDACION, destino: ESTATUS_CEDULA_INTEGRACION_AUTORIZACION, icon: 'bi-arrow-left-square' },
    { actual: ESTATUS_CEDULA_INTEGRACION_VALIDACION, destino: ESTATUS_CEDULA_INTEGRACION_CONCLUIDA, icon: 'bi-check2-square' },
  ]

  /**
   * permite obtener todos los posibes flujos en base al estado actual
   * @param estatusActua
   * @param estatusCedula 
   * @returns estatus finales
   */
  public getFlujoAcciones(estatusActual: string): FlujoCapturaCedulaIntegracion[] {
    return CedulaIntegracionService.ESTATUS_FLUJO_CAPTURA_CEDULA_INTEGRACION.filter(item => item.actual.value === estatusActual)
  }

  /** Obtiene el resumen de cédulas de integración.
   * @param filtraElaboracion Si es true, solo devuelve las cédulas en estatus 'ELABORACION'.
   *                           Si es false, devuelve todas excepto las 'ELABORACION'.
   *                           Si es null o undefined, no aplica filtro.
   * @returns Observable con el arreglo de resúmenes.
   */
  public getResumen(filtraElaboracion?: boolean | null): Observable<IntegracionCedulaResumen[]> {
    let params = new HttpParams();
    if (filtraElaboracion !== undefined && filtraElaboracion !== null) {
      params = params.set('filtraElaboracion', String(filtraElaboracion));
    }
    const url = `${this.apiUrlBase}/resumen`;
    return this.http.get<IntegracionCedulaResumen[]>(url, { params });
  }

  /** 
   * Permite realizar la consulta de los turnadores por defecto según el tipo de fase.
   * @param tipoFaseTurnado Tipo de fase para la cual se desean obtener los turnadores por defecto.
   * @param idIntegracionCedula ID de la cédula de integración.
   * @returns Observable con el detalle de la cédula.
   */
  public getTurnadorDefaultByTipo(tipoFaseTurnado: TipoFaseTurnadoEnum): Observable<ResponseListTurnadores> {
    const url = `${this.apiUrlBase}/getTurnadorDefaultByTipo`;
    return this.http.get<FaseTurnadaForm[]>(url,  {
      params: { tipoFaseTurnado: tipoFaseTurnado.toString() }, observe: 'response'
    });
  }

  /** 
   * Permite asignar un evaluador a las solicitudes seleccionadas.
   * @param asignadorEvaluador Objeto que contiene el evaluador y los IDs de las fases de evaluación.
   * @param tipoFaseTurnado Tipo de fase de turnado.
   * @returns Observable con la respuesta genérica del servidor.
   */
  public doAsignaEvaluadorPrueba(asignadorEvaluador:IAsignadorEvaluador, tipoFaseTurnado: TipoFaseTurnadoEnum | null): 
  Observable<ResponseGenericoType> {
    const apiUrl = `${this.apiUrlBase}/asigna-integrador`;
    const params = new HttpParams().set('tipoFaseTurnado', tipoFaseTurnado?.toString() ?? '');
    return this.http.put<ResponseGenerico>(apiUrl, asignadorEvaluador, { observe: 'response', params });
  }

  /**
   * POST /api/v1/integracion-cedulas/aperturar-cedulas
   * Solicita la reapertura de las cédulas indicadas.
   */
  public aperturarCedulas(dataidIntegracion: DataidIntegracionCedulaCommon, idsIntegracionCedula: number[], motivoApertura: string): 
  Observable<ResponseGenericoType> {
    const url = joinUrl(this.baseUrl(), 'aperturar-cedulas');
    const body = { dataidIntegracion, idsIntegracionCedula, motivoApertura };
    return this.http.post<ResponseGenerico>(url, body, { observe: 'response' })
      .pipe(catchError(this.handleError('aperturarCedulas')));
  }

  /**
   * GET /api/v1/integracion-cedulas/elaboracion-cedula?curp=...
   */
  public getElaboracionCedula(): Observable<ElaboracionCedulaIntegracion[]> {
    const url = joinUrl(this.baseUrl(), 'elaboracion-cedula');
    return this.http.get<ElaboracionCedulaIntegracion[]>(url)
      .pipe(catchError(this.handleError('getElaboracionCedula')));
  }

  /**
   * GET /api/v1/integracion-cedulas/revision-cedula?curp=...
   */
  public getRevisionCedula(): Observable<RevisionCedulaIntegracion[]> {
    const url = joinUrl(this.baseUrl(), 'revision-cedula');
    return this.http.get<RevisionCedulaIntegracion[]>(url)
      .pipe(catchError(this.handleError('getRevisionCedula')));
  }

  /**
   * GET /api/v1/integracion-cedulas/autorizacion-cedula?curp=...
   */
  public getAutorizacionCedula(): Observable<AutorizadorCedulaIntegracion[]> {
    const url = joinUrl(this.baseUrl(), 'autorizacion-cedula');
    return this.http.get<AutorizadorCedulaIntegracion[]>(url)
      .pipe(catchError(this.handleError('getAutorizacionCedula')));
  }

  /**
   * GET /api/v1/integracion-cedulas/validacion-cedula?curp=...
   */
  public getValidacionCedula(): Observable<ValidacionCedulaIntegracion[]> {
    const url = joinUrl(this.baseUrl(), 'validacion-cedula');
    return this.http.get<ValidacionCedulaIntegracion[]>(url)
      .pipe(catchError(this.handleError('getValidacionCedula')));
  }

  /**
   * GET /api/v1/integracion-cedulas/estatus-cedula?idIntegracionCedula=...
   */
  public getEstatusCedula(idIntegracionCedula: number): Observable<string> {
    const url = joinUrl(this.baseUrl(), 'estatus-cedula');
    const params = new HttpParams().set('idIntegracionCedula', String(idIntegracionCedula));
    return this.http.get(url, { params, responseType: 'text' })
      .pipe(catchError(this.handleError('getEstatusCedula')));
  }

  /** 
   * PUT /api/v1/integracion-cedulas/estatus-cedula/{idIntegracionCedula}?estatusCedula=...
   */
  public updateEstatusIntegracionCedula(idIntegracionCedula: number, nuevoEstatus: string): Observable<ResponseGenericoType> {
    const url = joinUrl(this.baseUrl(), 'estatus-cedula', idIntegracionCedula.toString());
    console.log('URL para actualizar estatus:', url);
    const params = new HttpParams()
      .set('estatusCedula', nuevoEstatus);
    return this.http.put<ResponseGenerico>(url, {}, { params, observe: 'response' });
  }

  private handleError(op: string) {
    return (err: unknown) => {
      console.error(`[IntegracionCedulaApiService:${op}]`, err);
      return throwError(() => err);
    };
  }


}
