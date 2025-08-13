import { PruebaEnum } from "../../../../commons/enums/fase-evaluacion.enum";

export interface CriterioIn {
  criterioGeneralId: number;
  criterioEspecificoId: number;
  minutoHallazgo: string; // "MM:SS"
}

export interface CreateDiagnosticoRequest {
  idPruebaPsicologica: number;
  nivelRiesgoId: number;
  prueba: PruebaEnum;
  criterios: CriterioIn[];
  recomendaciones: number[]; // IDs
}

export interface UpdateDiagnosticoRequest extends CreateDiagnosticoRequest {}

export interface CriterioDto {
  id: number;
  criterioGeneralId: number;
  criterioEspecificoId: number;
  minutoHallazgo: string; // "MM:SS"
}

export interface RecomendacionDto {
  id: number;
  recomendacionId: number;
}

export interface DiagnosticoResponse {
  id: number;
  nivelRiesgoId: number;
  prueba: PruebaEnum;
  fechaCreacion: string; // ISO
  criterios: CriterioDto[];
  recomendaciones: RecomendacionDto[];
}

/** Interfaces de tu componente (para mapear) */
export interface CriterioItemUI {
  criterioGeneral: number | '';
  criterioEspecifico: number | '';
  minutoHallazgo: string; // "MM:SS"
}

export interface RecomendacionItemUI {
  recomendacion: number | '';
}
