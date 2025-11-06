// common-integracion.model.ts
export type TipoClasificador =
  | 'SEMBLANZA'
  | 'RED_VINCULOS'
  | 'PERFIL_PSICOLOGICO'
  | 'SALUD_HABITOS'
  | 'SITUACION_ECONOMICA'
  | 'ANALISIS_INTEGRIDAD'
  | 'SINTESIS_TECNICA'
  | 'RESUMEN'
  | 'RECOMENDACIONES';

export const CLASIFICADOR_LABEL: Record<TipoClasificador, string> = {
  SEMBLANZA: 'Semblanza Profesional del Evaluado',
  RED_VINCULOS: 'Red de vínculos',
  PERFIL_PSICOLOGICO: 'Perfil psicológico',
  SALUD_HABITOS: 'Situación de Salud y Hábitos de Consumo',
  SITUACION_ECONOMICA: 'Situación Económico - Patrimonial',
  ANALISIS_INTEGRIDAD: 'Análisis de Integridad',
  SINTESIS_TECNICA: 'Síntesis Técnica',
  RESUMEN: 'Resumen',
  RECOMENDACIONES: 'Recomendaciones',
};

export const MAX_TEXTO = 8000;


/// nuevos campos

export interface DetalleSegmentoIntegracionView {
  segmento: string;
  aceptaArchivo: boolean;
  texto: string | null;
  documentoId?: number | null;
}

export enum SegmentoDetalleIntegracionEnum {
  semblanza = 'semblanza',
  redVinculos = 'redVinculos',
  perfilPsicologico = 'perfilPsicologico',
  situacionEconomica = 'situacionEconomica',
  analisisIntegridad = 'analisisIntegridad',
  // sin documento
  saludHabitos = 'saludHabitos',
  sintesisTecnica = 'sintesisTecnica',
  resumen = 'resumen',
  recomendaciones = 'recomendaciones'
}

export interface DetalleSegmentoIntegracionForm {
  detalleIntegracion: string;   // requerido
  documento?: File | null;      // opcional
}

export function segmentoAceptaArchivo(s: SegmentoDetalleIntegracionEnum): boolean {
  switch (s) {
    case SegmentoDetalleIntegracionEnum.saludHabitos:
    case SegmentoDetalleIntegracionEnum.sintesisTecnica:
    case SegmentoDetalleIntegracionEnum.resumen:
    case SegmentoDetalleIntegracionEnum.recomendaciones:
      return false;
    default:
      return true;
  }
}