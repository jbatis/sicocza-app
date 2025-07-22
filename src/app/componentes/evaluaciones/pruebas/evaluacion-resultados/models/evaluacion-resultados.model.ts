export interface IDatosEvaluacionResultados {
  idTipoPrueba: number,
  prueba: string
}

export interface NivelFechaHoraModel {
  idSolicitudEvaluacion: number | null;
  idFaseEvaluacion: number | null;
  dsNivel: string | null;
  dsFechaEvaluacion: string | null;
  dsHoraEvaluacion: string | null;
}

export interface HallazgosAreasModel {
  id?: number;
  dsFaseEvaluacion: string;
  dsHallazgo: string | null;
  isConfigurado?: boolean;
}