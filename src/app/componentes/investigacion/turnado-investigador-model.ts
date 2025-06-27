import { ComboModel } from "../commons/models/combo.model"

// Responde al listado de solicitudes de evaluación turnadas a investigadores
export interface IServidorPublicoTurnadoToInvestigador {
    idSolicitudEvaluacion: number,
    rfc: string,
    nombres: string,
    apellidoPaterno: string,
    apellidoMaterno: string,
    puesto: string,
    idInvestigadorAntecedente: number,
    nombreInvestigador: string
}

export interface IInvestigadorToServidorPublico {
    idInvestigadorAntecedentes: number,
    nombreInvestigador: string,
    curp: string
}

export interface IAsignadorInvestigador {
    investigador: ComboModel,
    idSolicitudEvaluacion: number[]
}

export interface IDistribucionSPTurnadoToInvestigador {
  servidorPublicoTurnadoPendiente?: IServidorPublicoTurnadoToInvestigador[],
  servidorPublicoTurnadoAsignado?: IServidorPublicoTurnadoToInvestigador[]
}