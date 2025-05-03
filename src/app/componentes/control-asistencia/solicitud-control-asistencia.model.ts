import { ComboModel } from "../commons/models/combo.model";

export interface ISolicitudControlAsistenciaResumen {
  id: number;
  nombre: string;
  rfc: string;
  motivoEvaluacion: string;
  fechaEvaluacion?: Date | null;
  horarioEvaluacion?: string | null;
  estatusAsistencia?: string | null;
  validadoRecepcion?: boolean;
}

export interface IProgramaFaseEvaluacion {
  id: number;
  nombre: string;
  rfc: string;
  motivoEvaluacion: string;
  faseEvaluacion: string;
  sedeEvaluacion: string;
  estatusSolicitud: string;
  fechaEvaluacion?: Date | null;
  horarioEvaluacion?: string | null;
  estatusAsistencia?: string | null;
  tipoInasistencia?: string | null;
  detalleInasistencia?: string | null;
}

export interface IFaseEvaluacionInasistencia {
  tipoInasistencia?: string | null;
  detalleInasistencia?: string | null;
}

export interface ISolicitudEvaluacionCancelacion {
  motivoCancelacion?: ComboModel | null;
  detalleCancelacion: string;
}
