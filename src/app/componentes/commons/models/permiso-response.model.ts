export interface Usuario {
  idUsuario: number;
  nombre: string;
  primerApellido: string;
  segundoApellido: string;
  curp: string;
  rfc: string;
  homoclave: string;
  email: string;
  perfilUsuario?: string;
}

export interface PerfilItem {
  perfil: string;
  alias: string;
}

export interface Asignaciones {
  perfiles: PerfilItem[];
}

export interface PermisoResponse {
  usuario: Usuario;
  asignaciones: Asignaciones;
}


// Salida esperada para las acciones de un componente, y limitar cada entrada.
export interface AccesoComponenteAcciones {
  componente: string;
  acciones: string[];
}