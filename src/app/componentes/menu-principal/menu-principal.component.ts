import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuPrincipalService } from './services/menu-principal.service';
import { MenuAdaptadoItem, PerfilData } from '../commons/models/modulo.models';
import { PerfilService } from '../../login/componentes/perfil.service';

@Component({
  selector: 'app-menu-principal',
  imports: [CommonModule, RouterModule],
  standalone: true,
  templateUrl: './menu-principal.component.html',
  styleUrl: './menu-principal.component.css'
})
export class MenuPrincipalComponent implements OnChanges {

  @Input() 
  public perfil: string = '';
  // Perfil del usuario que se recibe desde el componente padre
  // y se utiliza para adaptar el menú principal.
  public menuAdaptado: MenuAdaptadoItem[] = [];

  constructor(
    private perfilService: PerfilService,
    private menuService: MenuPrincipalService) {}

  /**
   * Este método se llama automáticamente cuando el input 'perfil' cambia.
   * Se utiliza para adaptar el menú principal según el perfil del usuario. 
   * Se adapta el menú según el perfil del usuario.
   * @param changes Cambios detectados en las propiedades del componente.
   */
  public ngOnChanges(changes: SimpleChanges): void {
    if (changes['perfil'] && changes['perfil'].currentValue !== '') {
      let menuData = this.menuService.getMenuByPerfil(this.perfil);
      this.menuAdaptado = this.mapPerfilToMenuAdaptado(menuData);
      this.perfilService.setPerfil(this.perfil);
      this.perfilService.setMenuAdaptado(this.menuAdaptado);
    }
  }

  /**
   * Mapea los datos del perfil a un formato adaptado para el menú.
   * @param perfilData Datos del perfil que contienen los permisos y módulos.
   * @returns Un array de objetos que representan los elementos del menú adaptado.
   */
  private mapPerfilToMenuAdaptado(perfilData: PerfilData): MenuAdaptadoItem[] {
    const iconosModulo: Record<string, string> = {
      PROGRAMACION: 'bi-calendar-check',
      EVALUACIONES: 'bi-card-checklist',
      INTEGRACION: 'bi-journal-check',
      INVESTIGACION_ANTECEDENTES: 'bi-search',
      GESTION: 'bi-gear'
    };
    const modulos = perfilData.permisos[0]?.modulos ?? [];
    return modulos.map((modulo, index) => {
      return {
        id: `${modulo.modulo.toLowerCase()}Menu${index}`,
        titulo: modulo.alias,
        icono: iconosModulo[modulo.modulo] || 'bi-folder',
        subModulos: (modulo.subModulos ?? []).map((sub, i) => ({
        ...sub
      }))
      };
    });
  }
}
