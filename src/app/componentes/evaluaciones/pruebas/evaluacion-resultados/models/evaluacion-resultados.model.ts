import { FaseEvaluacionEnum } from "../../../../commons/enums/fase-evaluacion.enum";

export interface IDatosEvaluacionResultados {
  idTipoPrueba: number,
  aliasPrueba: string,
  faseEvaluacion: FaseEvaluacionEnum
}

export interface NivelFechaHoraModel {
  idSolicitudEvaluacion: number | null;
  idFaseEvaluacion: number | null;
  dsNivel: string | null;
  dsFechaEvaluacion: string | null;
  dsHoraEvaluacion: string | null;
}

export interface HallazgosAreasModel {
  id?: number;
  dsFaseEvaluacion: string;
  dsHallazgo: string | null;
  isConfigurado?: boolean;
}

export enum TipoCedulaProcesar {
  CAPTURA_CEDULA = 'CAPTURA_CEDULA',
  CEDULA_SUPERVISION = 'CEDULA_SUPERVISION',
  CEDULA_REVISION = 'CEDULA_REVISION'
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