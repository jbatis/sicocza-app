export enum EstatusPruebaEvaluacion {
  POR_TURNAR = "POR_TURNAR",
  TURNADO = "TURNADO"
}

// Función para obtener el estatus de flujo a partir de la descripción
export function getEstatusPruebaEvaluacion(descripcion: string): EstatusPruebaEvaluacion | null {
    return Object.values(EstatusPruebaEvaluacion).find((estatus) => estatus === descripcion) || null;
}

// Función para obtener el nombre del enum a partir del valor
export function getNombreEstatusPruebaEvaluacion(valor: string): string | null {
    const entry = Object.entries(EstatusPruebaEvaluacion).find(([key, val]) => val === valor);
    return entry ? entry[0] : null;
}
