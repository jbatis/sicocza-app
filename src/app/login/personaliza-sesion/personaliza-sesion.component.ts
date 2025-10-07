import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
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
  private readonly http = inject(HttpClient);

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
    // Cargar perfiles desde archivo JSON
    // this.cargarPerfilesDesdeJSON();

    // Mantener la lógica original para obtener perfiles del servicio
    this.menuPrincipalService.getPerfilUsuario()
    .subscribe({
      next: (value) => {
        if (value.body) {
          let permisoResponse: PermisoResponse = value.body;
          // Si hay perfiles del servicio, los usamos; si no, mantenemos los del JSON
          if (permisoResponse.asignaciones.perfiles && permisoResponse.asignaciones.perfiles.length > 0) {
            this.perfiles = permisoResponse.asignaciones.perfiles;
          }
          this.userService.setUsuario(permisoResponse.usuario);
        } else {
          console.warn("No se encontraron perfiles de usuario desde el servicio, usando perfiles por defecto");
        }
      },
      error: (e: any) => {
        console.error("Error al obtener los perfiles de usuario desde el servicio", e);
        console.log("Usando perfiles por defecto desde JSON");
      }
    });
  }

  /**
   * Carga los perfiles desde el archivo JSON
   */
  private cargarPerfilesDesdeJSON(): void {
    this.http.get<{perfiles: PerfilItem[]}>('data/perfiles.json')
      .subscribe({
        next: (data) => {
          this.perfiles = data.perfiles;
          console.log("Perfiles cargados desde JSON:", this.perfiles);
        },
        error: (error) => {
          console.error("Error al cargar perfiles desde JSON:", error);
          // Fallback: asignar perfiles directamente en el código
          this.asignarPerfilesPorDefecto();
        }
      });
  }

  /**
   * Asigna perfiles por defecto si no se puede cargar el JSON
   */
  private asignarPerfilesPorDefecto(): void {
    this.perfiles = [
      {
        alias: "Autorizador de evaluación médica",
        perfil: "AUTORIZADOR_EVALUACION_MEDICA"
      },
      {
        alias: "Autorizador de evaluación psicológica",
        perfil: "AUTORIZADOR_EVALUACION_PSICOLOGICA"
      },
      {
        alias: "Autorizador de evaluación psicotécnica",
        perfil: "AUTORIZADOR_EVALUACION_PSICOTECNICA"
      },
      {
        alias: "Autorizador de evaluación socioeconómica",
        perfil: "AUTORIZADOR_EVALUACION_SOCIOECONOMICA"
      },
      {
        alias: "Autorizador de evaluación toxicológica",
        perfil: "AUTORIZADOR_EVALUACION_TOXICOLOGICA"
      },
      {
        alias: "Autorizador de integración",
        perfil: "AUTORIZADOR_INTEGRACION"
      },
      {
        alias: "Autorizador de programación",
        perfil: "AUTORIZADOR_PROGRAMACION"
      }
    ];
  }

  public enviarFormulario() {
    this.enviarDatos.emit(this.perfilSelected as PerfilItem);
    this.cerrar.emit();
  }
}
