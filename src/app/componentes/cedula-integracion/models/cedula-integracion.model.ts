import { ComboModel } from "../../commons/models/combo.model";

export enum EstatusCedulaIntegracion {
  CEDULA_PENDIENTE = 'PENDIENTE',
  CEDULA_ELABORACION = 'ELABORACION',
  CEDULA_REVISION = 'REVISION',
  CEDULA_AUTORIZACION = 'AUTORIZACION',
  CEDULA_VALIDACION = 'VALIDACION',
  CEDULA_CONCLUIDA = 'CONCLUIDA',
  CEDULA_APERTURADA = 'APERTURADA'
}

export function isEstatusCedulaIntegracion(v: unknown): v is EstatusCedulaIntegracion {
  return Object.values(EstatusCedulaIntegracion).includes(v as EstatusCedulaIntegracion);
}

export function parseEstatusCedula(s: string | null): EstatusCedulaIntegracion | null {
  const v = (s ?? '').trim().toUpperCase();
  return isEstatusCedulaIntegracion(v) ? v : null;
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


export type TipoPrueba = 'Psicotécnica' | 'Psicológica' | 'Socioeconómica' | 'Toxicológica' | 'Médica';
export type Asistencia = 'Asistencia' | 'Inasistencia' | 'Pendiente' | any;
export type Riesgo = 'Bajo' | 'Medio' | 'Alto';

export type EstatusCedula =
  | 'SIN_CAPTURA'
  | 'CAPTURA'
  | 'REVISION'
  | 'AUTORIZACION'
  | 'VALIDACION'
  | 'CONCLUIDA';

// Roles autorizados para aperturar
export type RolUsuario = 'SUPERVISOR_INTEGRACION' | 'AUTORIZADOR_INTEGRACION' | 'VALIDADOR_PROCESO';

export interface FilaEvaluacion {
  idCapturaCedula?: number;
  evaluacion: TipoPrueba;
  fechaEvaluacion: string;
  asistencia: Asistencia;
  fechaCierreCedula: string;
  riesgo: Riesgo;
  evaluador: string;
  estatus: EstatusCedula;
  urlCedula?: string;
}

export interface DataidIntegracionCedulaCommon {
  idIntegracionCedula: number | null;
  idSolicitudEvaluacion: number | null;
  estatusCedulaIntegracion?: EstatusCedulaIntegracion;
}

export interface EstatusIntegracion {
  label: string;
  value: EstatusCedulaIntegracion;
}

export interface FlujoCapturaCedulaIntegracion {
  actual: EstatusIntegracion,
  destino: EstatusIntegracion,
  icon: string
}

export const ESTATUS_CEDULA_INTEGRACION_PENDIENTE: EstatusIntegracion = { 
    value: EstatusCedulaIntegracion.CEDULA_PENDIENTE,
    label: 'Guardar' 
};

export const ESTATUS_CEDULA_INTEGRACION_ELABORACION: EstatusIntegracion = { 
    value: EstatusCedulaIntegracion.CEDULA_ELABORACION,
    label: 'Elaboración de Cédula' 
};

export const ESTATUS_CEDULA_INTEGRACION_REVISION: EstatusIntegracion = { 
    value: EstatusCedulaIntegracion.CEDULA_REVISION,
    label: 'Revisión de Cédula' 
};

export const ESTATUS_CEDULA_INTEGRACION_AUTORIZACION: EstatusIntegracion = { 
    value: EstatusCedulaIntegracion.CEDULA_AUTORIZACION,
    label: 'Autorización de Cédula' 
};

export const ESTATUS_CEDULA_INTEGRACION_VALIDACION: EstatusIntegracion = { 
    value: EstatusCedulaIntegracion.CEDULA_VALIDACION,
    label: 'Validación de Cédula' 
};

export const ESTATUS_CEDULA_INTEGRACION_CONCLUIDA: EstatusIntegracion = { 
    value: EstatusCedulaIntegracion.CEDULA_CONCLUIDA,
    label: 'Cédula Concluida' 
};