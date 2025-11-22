export interface CancelacionSolicitudRequest {
  idSolicitudEvaluacion?: number;
  motivoCancelacion: string;
  detalleCancelacion: string;
}

export interface CancelacionSolicitudResponse {
  idCancelacion: number;
  idSolicitudEvaluacion: number;
  motivoCancelacion: string;
  detalleCancelacion: string;
}