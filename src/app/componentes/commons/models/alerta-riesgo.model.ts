export interface AlertaRiesgoPruebaRecord {
  idAlertaRiesgoPrueba?: number;
  idFaseEvaluacion: number;
  faseEvaluacion?: string;
  dsAlertaRiesgo: string;
  isConfigurado?: boolean;
}

export interface IAlertaRiesgoPrueba {
  idAlertaRiesgoPrueba: number;
  dsAlertaRiesgo: string;
}

export interface FaseEvaluacionDetalleRecord {
  idFaseEvaluacion: number;
  idSolicitudEvaluacion: number;
  faseEvaluacion: string;
  nombreCompleto: string;
  rfc: string;
  fechaEvaluacion: string;      // ISO string, puedes convertir a Date si lo necesitas
  horarioEvaluacion: string;    // ISO string o 'HH:mm:ss'
  dsRegistroAsistencia: string;
}