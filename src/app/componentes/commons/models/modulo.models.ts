interface Acciones {
  accion: string;
}

interface Opcion {
  nombreOpcion: string;
  ruta: string;
  acciones: Acciones[];
}

interface SubModulo {
  nombre: string;
  ruta: string;
  icono: string;
  opciones: Opcion[];
}

interface Modulo {
  modulo: string;
  alias: string;
  subModulos: SubModulo[];
}

export interface PerfilData {
  perfil: string;
  permisos: Array<{
    pagina: number;
    modulos: Modulo[];
  }>;
}

// Salida esperada para el menú
export interface MenuAdaptadoItem {
  id: string;
  titulo: string;
  icono: string;
  subModulos?: SubModulo[];
}

