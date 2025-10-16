import { ComboModel } from "../../commons/models/combo.model";

export enum EstatusCedulaIntegracion {
  CEDULA_ELABORACION = 'ELABORACION',
  CEDULA_REVISION = 'REVISION',
  CEDULA_AUTORIZACION = 'AUTORIZACION',
  CEDULA_VALIDACION = 'VALIDACION'
}

export interface IntegracionCedulaResumen {
  idIntegracionCedula: number;
  // Datos de la solicitud / evaluado
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  motivoEvaluacion: string;
  fechaMaximaEvaluacion: string; // ISO-8601 (OffsetDateTime en backend)
  fechaMaximaCierre: string;     // ISO-8601
  numeroDocumento: string;

  // Datos del solicitante
  nombreSolicitante: string;
  apellidoPaternoSolicitante: string;
  apellidoMaternoSolicitante: string;

  // Turnadores (mapeados a ComboModel desde el backend)
  elaboracionCedula: ComboModel | null;
  revisorCedula: ComboModel | null;
  autorizadorCedula: ComboModel | null;
  validadorCedula: ComboModel | null;
}


export interface IDetalleTurnadoIntegracionCedula {
  pruebasEvaluacionPendientes?: IntegracionCedulaResumen[],
  pruebasEvaluacionAsignadas?: IntegracionCedulaResumen[]
}

export interface ElaboracionCedulaIntegracion {
  idSolicitudEvaluacion: number;
  idIntegracionCedula: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  fechaMaximaEvaluacion: string;
  fechaMaximaCierre: string;
  estatusCedula: string;
}

export interface RevisionCedulaIntegracion {
  idSolicitudEvaluacion: number;
  idIntegracionCedula: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  fechaMaximaEvaluacion: string;
  fechaMaximaCierre: string;
  integrador: string;
}

export interface AutorizadorCedulaIntegracion {
  idSolicitudEvaluacion: number;
  idIntegracionCedula: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  fechaMaximaCierre: string;
  resultadoPropuesto: string;
  autorizador: string;
}

export interface ValidacionCedulaIntegracion {
  idSolicitudEvaluacion: number;
  idIntegracionCedula: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  fechaMaximaEvaluacion: string;
  fechaMaximaCierre: string;
  validador: string;
}


// enums e interfaces compartidas

export type TipoPrueba = 'Psicotécnica' | 'Psicológica' | 'Socioeconómica' | 'Toxicológica' | 'Médica';
export type Asistencia = 'Asistencia' | 'Inasistencia' | 'Pendiente' | any;
export type Riesgo = 'Bajo' | 'Medio' | 'Alto';

// Estatus por FASE/PRUEBA (fila)
export type EstatusCedula =
  | 'SIN_CAPTURA'
  | 'CAPTURA'
  | 'REVISION'
  | 'AUTORIZACION'
  | 'VALIDACION'
  | 'CONCLUIDA';

// Estatus global de Integración (controla visibilidad columna “Aperturar Cédula”)
export type EstatusIntegracion = 'ELABORACION' | 'REVISION' | 'AUTORIZACION' | 'VALIDACION' | 'CONCLUIDA';

// Roles autorizados para aperturar
export type RolUsuario = 'SUPERVISOR_INTEGRACION' | 'AUTORIZADOR_INTEGRACION' | 'VALIDADOR_PROCESO';

export interface FilaEvaluacion {
  idIntegracionCedula?: number;            // ID de la integración (no se muestra)
  evaluacion: TipoPrueba;                  // Col 2: “Evaluación”
  fechaEvaluacion: string;                 // dd/MM/yyyy - Col 3
  asistencia: Asistencia;                  // Col 4
  fechaCierreCedula: string;               // dd/MM/yyyy - Col 5
  riesgo: Riesgo;                          // Col 6
  evaluador: string;                       // Col 7
  estatus: EstatusCedula;                  // Col 8
  urlCedula?: string;                      // para descarga (Col 9)
}

export interface DataidIntegracionCedulaCommon {
  idIntegracionCedula: number | null;
  idSolicitudEvaluacion: number | null;
}