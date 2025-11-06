// DTOs y modelos para la cédula de integración - Resultados de Integración
export interface DiagnosticoIntegracionDTO {
  id?: number | null;
  idResultadoIntegral: number;
  dsResultadoIntegral: string;
  criterios: DetalleCriterioIntegralItemDTO[];
  recomendaciones: DiagnoRecomendaIntegralItemDTO[];
}

export interface DetalleCriterioIntegralItemDTO {
  id?: number | null;
  idCriterioGeneral: number;
  dsCriterioGeneral: string;
  idCriterioEspecifico: number;
  dsCriterioEspecifico: string;
  minutoHallazgoSeg: number;
}

export interface DiagnoRecomendaIntegralItemDTO {
  id?: number | null;
  idRecomendacion: number;
  dsRecomendacion: string;
}

// Para selects (pueden venir de catálogos)
export interface OpcionResultadoIntegral { 
  value: number; label: string;
}
export interface OpcionCriterioGeneral { 
  value: number; label: string;
}
export interface OpcionCriterioEspecifico { 
  value: number; label: string; parentGeneralId: number;
}
export interface OpcionRecomendacion { 
  value: number; label: string; 
}

export interface IntegracionDetalleRef {
  id: number;
  diagnosticoId?: number | null;
}

// dtos parsers que serán usados en el servicio y componente
export interface CriterioDTO {
  id?: number | null;
  idCriterioGeneral: number;
  dsCriterioGeneral: string;
  idCriterioEspecifico: number;
  dsCriterioEspecifico: string;
  /** "MM:SS" */
  minutoHallazgo: string;
}

export interface RecomendacionDTO {
  id?: number | null;
  idRecomendacion: number;
  dsRecomendacion: string;
}

export interface DiagnosticoIntegracionParserDTO {
  idDiagnosticoIntegral?: number | null;
  idResultadoIntegral: number;
  dsResultadoIntegral: string;
  detallesCriterioIntegrales: CriterioDTO[];
  diagnoRecomendaIntegrales: RecomendacionDTO[];
}
