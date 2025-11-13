// Modelo de criterios de búsqueda para notificaciones
export interface NotificacionSearchCriteria {
  nombre?: string | null;
  curp?: string | null;
  dependencia?: string | null;
  puesto?: string | null;
  folioExpediente?: string | null;
  fechaAcuse?: string | null;              // ISO yyyy-MM-dd o null
  fechaMaximaEvaluacion?: string | null;   // ISO yyyy-MM-dd o null
}


// Tipos de gestión de notificaciones
export enum TIPO_GESTION_NOTIFICACION {
  POR_NOTIFICAR = 'POR_NOTIFICAR',
  POR_REVISAR = 'POR_REVISAR',
  NOTIFICADAS = 'NOTIFICADAS'
}

/** Base común de cualquier fila */
export interface NotificacionBaseRowDTO {
  idNotificacionExpediente: number;
  nombre: string;
  curp: string;
  dependencia: string;
  resultadoIntegral: string;
  folioExpediente: string;
}

/** POR_REVISAR agrega puesto */
export interface NotificacionPorRevisarRowDTO extends NotificacionBaseRowDTO {
  puesto: string;
}

/** NOTIFICADAS agrega fecha y estatus */
export interface NotificacionNotificadaRowDTO extends NotificacionBaseRowDTO {
  fechaNotificacionAcuse: string | null;
  estatus: string;
}

/** Unión aceptada por el componente (el contenedor asegura coherencia con el tipo) */
export type NotificacionRowDTO =
  | NotificacionBaseRowDTO
  | NotificacionPorRevisarRowDTO
  | NotificacionNotificadaRowDTO;

/** Payload de la acción de la fila */
export type NotificacionAction =
  | { type: 'navegar'; row: NotificacionBaseRowDTO }
  | { type: 'descargar-acuse'; row: NotificacionNotificadaRowDTO };