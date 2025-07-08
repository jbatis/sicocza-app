export interface ComboModel {
    value: number;
    label: string;
}


export interface DatosCandidatoModel {
    idSolicitudEvaluacion: number | null;
    apPaterno: string | null;
    apMaterno: string | null;
    nombreServidorPublico: string | null;
    rfcServidorPublico: string | null;
    curpServidorPublico: string | null;
    edadServidorPublico: number | null;
    dsEstadoCivil: string | null;
    dsInstitucionSolicitante: string | null;
    dsPuesto: string | null;
    dsMotivoEvaluacion: string | null;
    dsObjetoEvaluacion: string | null;
    dsNivel: string | null;
    fechaEvaluacion: string | null;
    horaEvaluacion: string | null;
    dsUnidadAdministrativa: string | null;
    dsUnidadResponsable: string | null;
    idEstatusProceso: number | null;
    dsEstatus: string | null;
    idObjetoEvaluacion: number | null;
    idMotivoEvalaucion: number | null;
    dsGenero: string | null;
    dsEscolaridad: string | null;
    dsLocalidad: string | null;
    idPuesto: number | null;
    idNivel: number | null;
    idInstitucionSolicitante: number | null;
    idUnidadResposable: number | null;
    idUnidadAdministrativa: number | null;
    isValidado: number | null;
}

export interface NivelFechaHoraModel {
    idSolicitudEvaluacion: number | null;
    idFaseEvaluacion: number | null;
    dsNivel: string | null;
    dsFechaEvaluacion: string | null;
    dsHoraEvaluacion: string | null;
}

export interface TabsGenericoModel {
    identificador: string;
    etiqueta: string;
    activo: boolean;
}