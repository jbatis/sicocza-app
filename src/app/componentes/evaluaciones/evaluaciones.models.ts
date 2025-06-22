import { ComboModel } from "../commons/models/combo.model";

export interface ISolicitudFaseEvaluacion {
  idSolicitudEvaluacion: number;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  curp: string;
  fechaEvaluacion?: Date | null;
  horarioEvaluacion?: string | null;
  puesto: string;
  evaluador: string;
  idFaseEvaluacion: number;
  idEvaluador: number;
}

export interface IEvaluadorPrueba {
  idEvaluadorPrueba: number;
  nombreEvaluador: string;
  estatus: number;
  curp: string;
  idTipoPrueba: number;
  nombrePrueba: string;
}

export interface IAsignadorEvaluador {
  evaluador: ComboModel;
  idsFaseEvaluacion: number[];
}

export interface IDistribucionPruebasTurnadas {
  pruebasEvaluacionPendientes?: ISolicitudFaseEvaluacion[],
  pruebasEvaluacionAsignadas?: ISolicitudFaseEvaluacion[]
}