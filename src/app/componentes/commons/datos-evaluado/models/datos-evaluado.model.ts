export interface ServidorPublicoEvaluado {
  fotoUrl: string; // ahora requerida: viene de BD/mock
  objetoEvaluacion: string;
  motivoEvaluacion: string;
  rfc: string;
  curp: string;
  primerApellido: string;
  segundoApellido: string;
  nombres: string;
  edad: string;
  estadoCivil: string;
  escolaridad: string;
  fechaIngresoInstitucion: string; // dd/mm/aaaa
  institucion: string;
  unidadAdministrativa: string;
  unidadResponsable: string;
  puesto: string;
  nivelTabulador: string;
  fechaMaximaEvaluacion: string;   // dd/mm/aaaa
  fechaMaximaCierre: string;       // dd/mm/aaaa
  integrador: string;
}
