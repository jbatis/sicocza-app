export enum EstatusFlujo {
    POR_ATENDER = "POR ATENDER",
    PROGRAMADA = "PROGRAMADA",
    REPROGRAMADA = "REPROGRAMADA",
    CANCELADA = "CANCELADA"
  }
  
// Función para obtener el estatus de flujo a partir de la descripción
export function getEstatusFlujo(descripcion: string): EstatusFlujo | null {
    return Object.values(EstatusFlujo).find((estatus) => estatus === descripcion) || null;
}

// Función para obtener el nombre del enum a partir del valor
export function getNombreEstatus(valor: string): string | null {
    const entry = Object.entries(EstatusFlujo).find(([key, val]) => val === valor);
    return entry ? entry[0] : null;
}
