export type ImageKey =
  | 'ingresosImagen'
  | 'gastosImagen'
  | 'relIngresoGastoImagen'
  | 'activosInmueblesImagen'
  | 'activosVehiculosImagen'
  | 'activosCuentasImagen'
  | 'activosNegociosImagen'
  | 'activosOtrosImagen'
  | 'pasivosImagen'
  | 'observacionesEcoImagen';

export interface ImageRef {
  idDocumento: number | null;
}

export interface SocioeconomicaTextosDTO {
  // Entorno Social
  entornoSocialObservaciones: string;

  // Información Académica
  infoAcademicaObservaciones: string;

  // Información Laboral
  infoLaboralObservaciones: string;

  // Análisis Económico
  ingresos: string;
  gastos: string;
  relIngresoGasto: string;
  activosInmuebles: string;
  activosVehiculos: string;
  activosCuentas: string;
  activosNegocios: string;
  activosOtros: string;
  pasivos: string;
  observacionesEco: string;

  // Conclusiones
  conclusionesObservaciones: string;
}

export interface SocioeconomicaImagenesDTO {
  ingresosImagen: ImageRef | null;
  gastosImagen: ImageRef | null;
  relIngresoGastoImagen: ImageRef | null;
  activosInmueblesImagen: ImageRef | null;
  activosVehiculosImagen: ImageRef | null;
  activosCuentasImagen: ImageRef | null;
  activosNegociosImagen: ImageRef | null;
  activosOtrosImagen: ImageRef | null;
  pasivosImagen: ImageRef | null;
  observacionesEcoImagen: ImageRef | null;
}

export interface PruebaSocioeconomicaDTO {
  idPruebaSocioeconomica: number | null; // null => alta; != null => update
  textos: SocioeconomicaTextosDTO;
  imagenes: SocioeconomicaImagenesDTO;
}

export const MAXLEN = {
  ENTORNO_SOCIAL_OBS: 5000,
  INFO_ACADEMICA_OBS: 3000,
  INFO_LABORAL_OBS: 3000,

  INGRESOS: 5000,
  GASTOS: 5000,
  REL_ING_GAS: 3000,
  ACT_INMUEBLES: 3000,
  ACT_VEHICULOS: 3000,
  ACT_CUENTAS: 3000,
  ACT_NEGOCIOS: 3000,
  ACT_OTROS: 3000,
  PASIVOS: 3000,
  OBS_ECO: 3000,

  CONCLUSIONES_OBS: 3000,
} as const;

export const IMG_LIMIT_BYTES = 500 * 1024; // 500KB
export const IMG_ACCEPT = '.jpg,.jpeg';
