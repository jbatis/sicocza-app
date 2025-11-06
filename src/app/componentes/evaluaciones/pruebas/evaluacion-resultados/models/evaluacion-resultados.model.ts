import { FaseEvaluacionEnum } from "../../../../commons/enums/fase-evaluacion.enum";

export interface IDatosEvaluacionResultados {
  idTipoPrueba: number,
  aliasPrueba: string,
  faseEvaluacion: FaseEvaluacionEnum
}

export interface NivelFechaHoraModel {
  idSolicitudEvaluacion: number | null;
  faseEvaluacion: string | null;
  dsFechaEvaluacion: string | null;
  dsHoraEvaluacion: string | null;
  registroAsistencia: string | null;
}

export interface HallazgosAreasModel {
  id?: number;
  dsFaseEvaluacion: string;
  dsHallazgo: string | null;
  isConfigurado?: boolean;
}

export enum TipoCedulaProcesar {
  CAPTURA_CEDULA = 'CAPTURA',
  CEDULA_SUPERVISION = 'SUPERVISION',
  CEDULA_REVISION = 'REVISION',
  CEDULA_CORRECCION = 'CORRECCION',
  CEDULA_CONCLUIDA = 'CONCLUIDA'
}

export interface CapturaCedulaDetalleRecord {
    idCapturaCedula: number;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    rfc: string;
    fechaEvaluacion: Date;
    horarioEvaluacion: string;
    puesto: string;
    nombreCompleto: string;
}

export interface CapturaCedulaRecord {
    idCapturaCedula: number;
    idSolicitudEvaluacion: number;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    rfc: string;
    fechaEvaluacion: Date;
    horarioEvaluacion: string;
    nombreEvaluador: string;
    estatusCedula: string;
}

export interface CapturaCedulaRevisorRecord {
    idCapturaCedula: number;
    idSolicitudEvaluacion: number;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    rfc: string;
    fechaEvaluacion: Date;
    horarioEvaluacion: string;
    nombreEvaluador: string;
    revisor: string;
}

export interface CapturaCedulaAutorizadorRecord {
    idCapturaCedula: number;
    idSolicitudEvaluacion: number;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    rfc: string;
    fechaEvaluacion: Date;
    horarioEvaluacion: string;
    autorizador: string;
}

export interface CedulaData {
  idSolicitudEvaluacion: number;
  idCapturaCedula: number;
  tipoCedulaProcesar: TipoCedulaProcesar;
  faseEvaluacion: FaseEvaluacionEnum | null;
}
