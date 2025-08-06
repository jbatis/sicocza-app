import { FaseEvaluacionEnum } from "../../commons/enums/fase-evaluacion.enum";
import { TipoFaseTurnadoEnum } from "../../commons/enums/tipo-fase-turnado.enum";

export interface FaseTurnadaForm {
  id: number;
  nombreCompleto: string;
  curp: string;
  tipoFaseTurnado: TipoFaseTurnadoEnum;
  prueba: FaseEvaluacionEnum;
  isDefault: boolean;
}

export interface FaseEvaluacionAsistenciaRecord {
  faseEvaluacion: string;
  fechaEvaluacion: string; // En Angular manejamos fechas como string desde la API
  horarioEvaluacion: string; // En Angular manejamos tiempo como string desde la API
  dsRegistroAsistencia: string;
}