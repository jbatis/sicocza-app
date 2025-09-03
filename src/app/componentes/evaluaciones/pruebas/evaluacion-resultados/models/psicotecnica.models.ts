export type TecnicaKey = 
    'MGQT' | 
    'DLST' | 
    'ZCT' | 
    'OTRA' | 
    'NO APLICA';

export type SistemaCalifKey =
  | 'ANÁLISIS GLOBAL'
  | 'ESCALA DE 3 PUNTOS'
  | '4TO. GRÁFICO / ESCALA DE 3 PUNTOS'
  | 'OSS-3'
  | 'ESS'
  | 'ESCALA DE 7 PUNTOS'
  | 'REPLANTEAMIENTO'
  | 'NO APLICA';

export type DeteccionTecnicaKey = 
    'SI' | 
    'NO' | 
    'NO CONCLUYENTE' | 
    'DISTORSIÓN';
    
export type PruebaKey = 'CIBG' | 'ZAVIC';

export interface ImageRef {
  idDocumento: number | null;
}

export interface ResultadoPreguntaRow {
  id: number | null; // null => sólo GUI
  pregunta: string;  // 300 máx
  calificacion: number; // -12..12
  deteccionTecnica: DeteccionTecnicaKey | null;
}

export interface ResultadoPsicotecnicoRow {
  id: number | null; // null => sólo GUI
  prueba: PruebaKey | null; // obligatorio siempre
}

export interface PsicotecnicaTextos {
  resultadoTecnico: string; // 10 (texto corto)
  tendencia: string;        // 200
  descripcion: string;      // 500
  
  factoresInterpretacionTexto: string;  // 5000
  escenariosIntegridadTexto: string;    // 5000
}

export interface PsicotecnicaImagenes {
  factoresInterpretacion: ImageRef;
  escenariosIntegridad: ImageRef;
}

export interface PruebaPsicotecnicaDTO {
  idPruebaPsicotecnica: number | null; // null => INSERT
  tecnica: TecnicaKey | null;
  sistemaCalificacion: SistemaCalifKey | null;

  resultadosPreguntas: ResultadoPreguntaRow[];   // pueden ser 0..N, si hay N => válidos
  resultadosPsicotecnicos: ResultadoPsicotecnicoRow[]; // al menos 1, siempre oblig.
  textos: PsicotecnicaTextos;
  imagenes: PsicotecnicaImagenes;
}
