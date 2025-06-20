import dayjs from 'dayjs/esm';
import { ComboModel } from "../commons/models/combo.model";

export interface IProgramaFaseEvaluacion {
    idFaseEvaluacion?: number | null;
    faseEvaluacion: string;
    sedeEvaluacion?: ComboModel | null;
    fechaEvaluacion?: dayjs.Dayjs | null;
    horarioEvaluacion?: string | null;
    configurado: boolean;
}

// Permite realizar el llenado de la información de los datos que se recuperan del backend..
export interface ISolicitudEvaluacion {
    idSolicitudEvaluacion: string;
    institucionSolicitante?: ComboModel | null;
    solicitante?: ComboModel | null;
    fechaSolicitud?: dayjs.Dayjs | null;
    viaSolicitud?: ComboModel | null;
    numeroDocumento?: string | null;
    objetivoEvaluacion?: ComboModel | null;
    rfc?: string | null;
    curp?: string | null;
    apellidoPaterno?: string | null;
    apellidoMaterno?: string | null;
    nombres?: string | null;
    edad?: number | null;
    estadoCivil?: ComboModel | null;
    genero?: ComboModel | null;
    escolaridad?: ComboModel | null;
    localidad?: ComboModel | null;
    fechaIngresoInstitucion?: dayjs.Dayjs | null;
    motivoEvaluacion?: ComboModel | null;
    unidadResponsable?: ComboModel | null;
    unidadAdministrativa?: ComboModel | null;
    puesto?: ComboModel | null;
    nivel?: ComboModel | null;
    funciones?: string | null | undefined;
    estatusEvaluacion?: string | null;
    fasesEvaluacion?: IProgramaFaseEvaluacion[] | null;
}

// Permite realizar el llenado de la información de los datos que se van a persistir en el backend.
export type NewSolicitudEvaluacion = Omit<ISolicitudEvaluacion, 'idSolicitudEvaluacion' | 'fasesEvaluacion' | 'estatusEvaluacion' > & { idSolicitudEvaluacion: null };

// Detalla la información de la solicitud.
export interface SolicitudExistente {
    id: number;
    rfc: string;
    idSolicitud: string;
    estatu: string;
}

export interface ResponseGenerico {
    id: string;
    mensaje: string;
    estatus: string;
}

export interface ISolicitudFaseEvaluacion {
  id: number;
  nombre: string;
  rfc: string;
  fechaEvaluacion?: Date | null;
  horarioEvaluacion?: string | null;
  puesto: string;
  evaluador: string;
}

export interface IResumenSolicitudFaseEvaluacion {
  porTurnar: number;
  porReTurnar: number;
}

export interface IAsignadorEvaluador {
  evaluador: ComboModel;
  lstIdsFaseEvaluacion: number[];
}


// Ajustes al nuevo flujo.

export interface SolicitudEvaluacionResumen {
  id: number;
  nombre: string;
  apellidoPaterno: string,
  apellidoMaterno: string,
  rfc: string;
  fechaSolicitud: any,
  institucion: string;
  motivoEvaluacion: string;
  estatus: string;
}

export interface DetalleEvaluacionProgramada {
  id: number;
  nombreServidorPublicoCompleto: string;
  rfc: string;
  curp: string;
  nombreSolicitanteCompleto: string;
  institucion: string;
  puesto: string;
  motivoEvaluacion: string;
  fasesEvaluacion: IProgramaFaseEvaluacion[];
}