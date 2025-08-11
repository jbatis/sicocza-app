import { ComboModel } from "../../../../commons/models/combo.model";

export interface PruebaPsicologica {
  id?: number;
  idCapturaCedula: number;
  coeficienteIntelectual: { id?: number; tipo: ComboModel; observaciones: string; archivo: File };
  proyectiva: { id?: number; tipo: ComboModel; observaciones: string; archivo: File };
  estructurada: { id?: number; tipo: ComboModel; observaciones: string; archivo: File };
  otras: { id?: number; tipo: ComboModel; observaciones: string; archivo: File }[];
}

export interface PruebaPsicologicaSimpleDTO {
  id?: number;
  tipo: ComboModel;
  observaciones: string;
  idDocumento: number;
}

export interface PruebaPsicologicaDTO {
  id?: number;
  idCapturaCedula: number;
  coeficienteIntelectual: PruebaPsicologicaSimpleDTO;
  proyectiva: PruebaPsicologicaSimpleDTO;
  estructurada: PruebaPsicologicaSimpleDTO;
  otras: PruebaPsicologicaSimpleDTO[];
}

export interface PruebaPsicologicaDetalleDTO {
  id?: number;
  tipo: ComboModel;
  observaciones: string;
}