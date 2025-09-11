import { TipoCedulaProcesar } from "./evaluacion-resultados.model";

export interface EstatusCedula {
  label: string;
  value: TipoCedulaProcesar;
}

export interface FlujoCapturaCedula {
  actual: EstatusCedula,
  destino: EstatusCedula,
  icon: string
}

export const ESTATUS_CAPTURA: EstatusCedula = { 
    value: TipoCedulaProcesar.CAPTURA_CEDULA,
    label: 'Captura de Cédula' 
};

export const ESTATUS_SUPERVISION: EstatusCedula = { 
    value: TipoCedulaProcesar.CEDULA_SUPERVISION,
    label: 'Supervisión de Cédula' 
};

export const ESTATUS_REVISION: EstatusCedula = { 
    value: TipoCedulaProcesar.CEDULA_REVISION,
    label: 'Revisión de Cédula' 
};

export const ESTATUS_CORRECCION: EstatusCedula = { 
    value: TipoCedulaProcesar.CEDULA_CORRECCION,
    label: 'Corrección de Cédula' 
};

export const ESTATUS_CONCLUIDA: EstatusCedula = { 
    value: TipoCedulaProcesar.CEDULA_CONCLUIDA,
    label: 'Cédula Concluida' 
};

export interface ResultadoEvaluacionDTO {
  isConfiguradaAlertaRiesgo: boolean;
  estatusCedula: string | null;
}

type IdentificadorFlujo = 'PROCESADA' | 'ACTUAL' | 'PENDIENTE';

export interface FlujoVisual {
  value: string;
  label: string;
  estatus: IdentificadorFlujo;
}