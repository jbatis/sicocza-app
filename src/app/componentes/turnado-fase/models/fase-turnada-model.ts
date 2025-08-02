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