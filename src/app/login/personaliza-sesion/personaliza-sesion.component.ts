import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuPrincipalService } from '../../componentes/menu-principal/services/menu-principal.service';
import { PerfilItem, PermisoResponse } from '../../componentes/commons/models/permiso-response.model';
import { UserService } from '../componentes/user.service';
import { ReplaceUnderscorePipe } from '../../componentes/pipes/replace-underscore.pipe';

@Component({
  selector: 'modal-personaliza-sesion',
  imports: [CommonModule, FormsModule, ReplaceUnderscorePipe],
  templateUrl: './personaliza-sesion.component.html',
  styleUrl: './personaliza-sesion.component.css'
})
export class PersonalizaSesionComponent implements OnInit {

  public perfiles: PerfilItem[] = [];
  public perfilSelected: PerfilItem | null = null;

  private readonly userService = inject(UserService);

  /**
   * Emitter para enviar los datos del perfil seleccionado.
   * Se emite cuando el usuario selecciona un perfil y envía el formulario.
   */
  @Output()
  public enviarDatos = new EventEmitter<PerfilItem>();

  /**
   * Emitter para cerrar el modal.
   */
  @Output()
  public cerrar = new EventEmitter<void>();

  constructor(private menuPrincipalService: MenuPrincipalService) { }

  public ngOnInit(): void {
    this.menuPrincipalService.getPerfilUsuario()
    .subscribe({
      next: (value) => {
        if (value.body) {
          let permisoResponse: PermisoResponse = value.body;
          this.perfiles = permisoResponse.asignaciones.perfiles || [];
          this.userService.setUsuario(permisoResponse.usuario);
        } else {
          console.warn("No se encontraron perfiles de usuario");
        }
      },error: (e: any) => {
        console.error("Error al obtener los perfiles de usuario", e);
      }
    });
  }

  public enviarFormulario() {
    this.enviarDatos.emit(this.perfilSelected as PerfilItem);
    this.cerrar.emit();
  }

}
