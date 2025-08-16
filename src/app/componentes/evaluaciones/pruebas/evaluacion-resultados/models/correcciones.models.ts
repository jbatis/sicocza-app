import { FaseEvaluacionEnum } from "../../../../commons/enums/fase-evaluacion.enum";

export interface CorreccionCreateRequest {
  detalle: string;
  tipoPrueba: FaseEvaluacionEnum;
  idPrueba: number;
}

export interface CorreccionResponse {
  id: number;
  detalle: string;
  tipoPrueba: FaseEvaluacionEnum;
  idPrueba: number;
}
