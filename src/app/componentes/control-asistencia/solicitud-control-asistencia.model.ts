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


export interface ISolicitudControlAsistenciaResumenV2 {
  idSolicitudEvaluacion: number;
  nombreServidorPublico: string;
  rfcServidorPublico: string;
  idMotivoEvaluacion: number;
  dsMotivoEvaluacion: string;
  fechaEvaluacion: string;
  horaEvaluacion: string;
  idEstatusProceso: number;
  dsEstatusProceso: number;
  idFaseEvaluacion: number;
  dsFaseEvaluacion: string;
  isValidado?: boolean;
}

export interface IValidarCandidato {
  idSolicitudEvaluacion: number;
  idEstatusProceso: number;
  dsEstatus: String;
  idObjetoEvaluacion: number;
  dsObjetoEvaluacion: string;
  idMotivoEvalaucion: number;
  dsMotivoEvaluacion: string;
  rfcServidorPublico: string;
  curpServidorPublico: string;
  nombreServidorPublico: string;
  edadServidorPublico: number;
  dsEstadoCivil: string;
  dsGenero: string;
  dsEscolaridad: string;
  dsLocalidad: string;
  idPuesto: number;
  dsPuesto: string;
  idNivel: number;
  dsNivel: string;
  idInstitucionSolicitante: number;
  dsInstitucionSolicitante: string;
  idUnidadResposable: number;
  dsUnidadResponsable: string;
  idUnidadAdministrativa: number;
  dsUnidadAdministrativa: string;
}

export interface ITrValidarCandidato {
  idValidarCandidato: number | any;
  idSolicitudEvaluacion: number;
  tipoDocumento: String;
  sizeDocumento: number;
  nombreImagen: String;
  documento: String;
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
