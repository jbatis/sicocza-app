import { Injectable } from '@angular/core';
import { MenuAdaptadoItem } from '../../componentes/commons/models/modulo.models';

@Injectable({
  providedIn: 'root'
})
export class PerfilService {

  private menuAdaptado: MenuAdaptadoItem[] = [];
  private perfil: string = '';

  constructor() { }

  public setPerfil(perfil: string): void {
    this.perfil = perfil;
  }

  public setMenuAdaptado(menu: MenuAdaptadoItem[]): void {
    this.menuAdaptado = menu;
  }

  public getPerfil(): string {
    return this.perfil;
  }

  /**
   * Verifica si el perfil actual coincide con el perfil proporcionado
   * @param namePerfil Nombre del perfil a verificar
   * @returns Verdadero si el perfil coincide, falso en caso contrario
   */
  public hasPerfil(namePerfil: string): boolean {
    return this.perfil === namePerfil;
  }

  /**
   * Verifica si una acción está presente en un componente específico
   * Ejemplo de uso:
   * Tiene la acción "registro" en el componente "CONTROL_ASISTENCIA"
   * this.perfilService.hasAccion('CONTROL_ASISTENCIA', 'registro');
   */
  public hasAccion(componente: string, accion: string): boolean {
    return this.menuAdaptado.some(modulo =>
      modulo.subModulos?.some(sub =>
        sub.opciones?.some(op =>
          op.nombreOpcion === componente &&
          op.acciones?.some(a => a.accion === accion)
        )
      ));
  }

  /**
   * Verifica si al menos una acción está presente en un componente específico
   * Ejemplo de uso:
   * Tiene alguna acción de este conjunto dentro de "CONTROL_ASISTENCIA"
   * this.perfilService.hasAnyAccion('CONTROL_ASISTENCIA', ['registro', 'editar']);
   */
  public hasAnyAccion(componente: string, acciones: string[]): boolean {
    return acciones.some(accion => this.hasAccion(componente, accion));
  }

  /**
   * Devuelve todas las acciones disponibles.
   * Si se indica componente, filtra solo ese componente.
   * Ejemplo de uso:
   * Obtener solo las acciones del componente "CONTROL_ASISTENCIA"
   * this.perfilService.getAcciones('CONTROL_ASISTENCIA');
   * 
   */
  public getAcciones(componente?: string): string[] {
    const acciones = this.menuAdaptado
      .flatMap(modulo => modulo.subModulos ?? [])
      .flatMap(sub => sub.opciones ?? [])
      .filter(op => !componente || op.nombreOpcion === componente)
      .flatMap(op => op.acciones ?? [])
      .map(a => a.accion);
    return Array.from(new Set(acciones));
  }

}
