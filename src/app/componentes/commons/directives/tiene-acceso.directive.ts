import { PerfilService } from '../../../login/componentes/perfil.service';
import {
  Directive,
  Input,
  TemplateRef,
  ViewContainerRef,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { AccesoComponenteAcciones } from '../models/permiso-response.model';

@Directive({
  selector: '[tieneAccion]',
  standalone: true
})
export class TieneAccesoDirective implements OnChanges {
  // Esta directiva se utiliza para mostrar u ocultar elementos
  // basándose en los permisos del perfil del usuario.
  // Si el perfil tiene acceso a alguna de las acciones del componente,
  // se muestra la plantilla; de lo contrario, se limpia la vista.
  @Input('tieneAccion') permisos: AccesoComponenteAcciones[] = [];

  constructor(
      private templateRef: TemplateRef<any>,
      private viewContainer: ViewContainerRef,
      private perfilService: PerfilService
  ) {}

  /**
   * Detecta cambios en las entradas y actualiza la vista.
   * Se llama automáticamente cuando cambian las propiedades de entrada.
   */
  public ngOnChanges(changes: SimpleChanges): void {
      this.updateView();
  }

  /**
   * Actualiza la vista según las acciones y el componente proporcionados.
   * Si el perfil tiene acceso a alguna de las acciones del componente,
   * se muestra la plantilla; de lo contrario, se limpia la vista.
   */
  private updateView(): void {
    const tieneAcceso = this.permisos.some(entry => this.perfilService.hasAnyAccion(entry.componente, entry.acciones));
    if (tieneAcceso) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}
