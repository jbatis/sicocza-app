import { FaseEvaluacionEnum } from "../../../../commons/enums/fase-evaluacion.enum";

export interface CorreccionCreateRequest {
  detalle: string;
  tipoPrueba: FaseEvaluacionEnum | null;
  idPrueba: number | null;
}

export interface CorreccionResponse {
  id: number;
  detalle: string;
  tipoPrueba: FaseEvaluacionEnum | null;
  idPrueba: number | null;
}
