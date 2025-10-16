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

export interface CommonIntegracionDTO {
  curp: string;
  tipo: TipoClasificador;
  texto: string;
  // Si backend necesita ID u otros metadatos, agrégalos aquí
  lastUpdate?: string;
}

export const MAX_TEXTO = 8000;

export function permiteImagen(tipo: TipoClasificador): boolean {
  // NO visible para estos tipos:
  if (['SALUD_HABITOS', 'SINTESIS_TECNICA', 'RESUMEN', 'RECOMENDACIONES'].includes(tipo)) {
    return false;
  }
  return true;
}
