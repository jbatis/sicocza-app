import { ComboModel } from "../commons/models/combo.model";

export interface ISolicitudControlAsistenciaResumen {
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
  idSolicitudEvaluacion: number;
  documento: FormData;
}


export interface ITablaRecepcionAsistencia {
  idFaseEvaluacion: number;
  dsFaseEvaluacion: string;
  idSedeEvaluacion: number;
  dsSedeEvaluacion: string;
  fechaEvaluacion: string;
  horaEvaluacion: string;
  idSolicitudEvaluacion: number;
  idEstatusProceso: number;
  dsEstatusProceso: string;
  isValidado: Boolean;
  idRegistroAsistencia: number;
  dsRegistroAsistencia: string;
}

export interface IFaseEvaluacionInasistencia {
  idJustifcacionInasistencia: number;
  idFaseEvaluacion: number;
  dsJustificacion: string;
  idTipoInasistencia: number;
  dsTipoInasistencia: string;
}

export interface ICsvProgramadasPorPeriodo {
  idSolicitudEvaluacion: number;
  nombreServidorPublico: String;
  rfcServidorPublico: String;
  dsMotivoEvaluacion: String;
  dsFaseEvaluacion: String;
  dsSedeEvaluacion: String;
  fechaEvaluacion: String;
  horaEvaluacion: String;
  dsRegistroAsistencia: String;
}

/* export interface IProgramaFaseEvaluacion {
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
} */

export interface ISolicitudEvaluacionCancelacion {
  motivoCancelacion?: ComboModel | null;
  detalleCancelacion: string;
}

export interface filtrado {
  fechaInicial: string | null;
  fechaFinal: string | null;
}