export interface FiltroDetalleInvestigaciones {
    rfc: string,
    nombre: string
}

export interface IInvestigacionesEvaluacionResumen {
    idSolicitudEvaluacion: number,
    nombre: string,
    apellidoPaterno: string,
    apellidoMaterno: string,
    rfc: string,
    puesto: string,
    fechaEvaluacion: string,
    dsMotivoEvaluacion: string,
    estatusInvestigacion: number,
    dsEstatusInvestigacion: string,
}

export interface IAntecedentesDatosCandidatoDetail {
    id: number,
    nombre: string;
    apellidoPaterno: string,
    apellidoMaterno: string,
    rfc: string,
    curp: string,
    edad: number,
    estadoCivil: string,
    intitucion: string,
    area: string,
    puesto: string,
    fechaEvaluacion: string,
    motivoEvaluacion: string,
    objetivoEvaluacion: string,
    idInvestigacion: number,
    conclusionInvestigacion: string,
    estatusInvestigacion: string,
    dsUnidadAdministrativa: string,
    dsUnidadResponsable: string
}

export interface IInvestigacionAntecedentes {
    idInvestigacion: number,
    conclusionInvestigacion: string,
    estatusInvestigacion: string,
    idDocumentoInvestigacion: number
}