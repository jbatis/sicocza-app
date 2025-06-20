export enum EstatusFlujoEnum {
  POR_ATENDER = 1,
  PROGRAMADA = 2,
  RE_PROGRAMADA = 3,
  ATENDIDA = 4,
  CANCELADA = 5
}

export const EstatusFlujoLabels: Record<EstatusFlujoEnum, string> = {
  [EstatusFlujoEnum.POR_ATENDER]: "Por Atender",
  [EstatusFlujoEnum.PROGRAMADA]: "Programada",
  [EstatusFlujoEnum.RE_PROGRAMADA]: "Reprogramada",
  [EstatusFlujoEnum.ATENDIDA]: "Atendida",
  [EstatusFlujoEnum.CANCELADA]: "Cancelada"
};

