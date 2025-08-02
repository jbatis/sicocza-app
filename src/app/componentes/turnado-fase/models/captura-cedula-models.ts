export interface IBaseCedula {
  idCapturaCedula: number;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  rfc: string;
  fechaEvaluacion?: Date | null;
  horarioEvaluacion?: string | null;
  curp: string;
  puesto: string;
  prueba: string;
  nombreEvaluador: string;
}

