import { FaseEvaluacionEnum } from "../../commons/enums/fase-evaluacion.enum";

export type FaseConclusionKey =
| FaseEvaluacionEnum.PSICOTECNICA
| FaseEvaluacionEnum.TOXICOLOGICA
| FaseEvaluacionEnum.SOCIOECONOMICA
| FaseEvaluacionEnum.PSICOLOGICA
| FaseEvaluacionEnum.MEDICA;


export interface ConclusionesCedula {
conclusiones: Record<FaseConclusionKey, string>;
}


export const FASES_LABEL: Record<FaseConclusionKey, string> = {
    PSICOTECNICA: 'Conclusiones de la Fase Psicotécnica',
    TOXICOLOGICA: 'Conclusiones de la Fase Toxicológica',
    SOCIOECONOMICA: 'Conclusiones de la Fase Socioeconómica',
    PSICOLOGICA: 'Conclusiones de la Fase Psicológica',
    MEDICA: 'Conclusiones de la Fase Médica',
};


export const ORDEN_FASES: FaseConclusionKey[] = [
    FaseEvaluacionEnum.PSICOTECNICA,
    FaseEvaluacionEnum.TOXICOLOGICA,
    FaseEvaluacionEnum.SOCIOECONOMICA,
    FaseEvaluacionEnum.PSICOLOGICA,
    FaseEvaluacionEnum.MEDICA,
];