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
  idIntegracionCedula: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  fechaMaximaEvaluacion: string;
  fechaMaximaCierre: string;
  validador: string;
}
