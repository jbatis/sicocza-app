export interface DatosEvaluadoDTO {
  idSolicitudEvaluacion: number | null;
  dsObjetivoEvaluacion: string | null;
  dsMotivoEvaluacion: string | null;
  rfc: string | null;
  curp: string | null;
  apellidoPaterno: string | null;
  apellidoMaterno: string | null;
  nombre: string | null;
  edad: number | null;
  dsEstadoCivil: string | null;
  dsEscolaridad: string | null;
  fechaIngresoInstitucion: string | null; // LocalDate en backend, ISO-8601 (yyyy-MM-dd)
  institucionSolicitante: string | null;
  unidadAdministrativa: string | null;
  unidadResponsable: string | null;
  puesto: string | null;
  nivel: string | null;
  fechaMaximaCierre: string | null; // OffsetDateTime en backend, ISO-8601
  fechaMaximaEvaluacion: string | null; // OffsetDateTime en backend, ISO-8601
  integrador: string | null;
  idDocumento: number | null;
  rutaArchivo: string | null;
  tipoContenido: string | null;
  funcionesServidorPublico: string | null;
}

export interface DatosPruebasEvaluadoDTO {
  idCapturaCedula: number | null;
  evaluacion: string | null;
  fechaEvaluacion: string | null; // Instant en backend, ISO-8601
  asistencia: string | null;
  fechaCierreCedula: string | null;
  riesgo: string | null;
  nombreEvaluador: string | null;
  estatusCedula: string | null;
}

export interface ValidacionPruebaResumenDTO {
  conclusiones: string | null;
  prueba: string | null;
}
