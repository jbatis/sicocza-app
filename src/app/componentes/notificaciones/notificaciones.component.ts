import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TienePerfilDirective } from '../commons/directives/tiene-perfil.directive';
import { BusquedaNotificacionComponent } from './busqueda/busqueda-notificacion.component';
import { TIPO_GESTION_NOTIFICACION } from './models/notificacion-busqueda';

@Component({
  selector: 'app-notificaciones',
  imports: [
    CommonModule,
    TienePerfilDirective,
    BusquedaNotificacionComponent
  ],
  templateUrl: './notificaciones.component.html',
  styleUrl: './notificaciones.component.css'
})
export class NotificacionesComponent implements OnInit {

  public TIPO_GESTION_NOTIFICACION_NOTIFICADAS = TIPO_GESTION_NOTIFICACION.NOTIFICADAS;
  public TIPO_GESTION_NOTIFICACION_POR_NOTIFICAR = TIPO_GESTION_NOTIFICACION.POR_NOTIFICAR;
  public TIPO_GESTION_NOTIFICACION_POR_REVISAR = TIPO_GESTION_NOTIFICACION.POR_REVISAR;

  public activeTab = '';

  // Definición de las pestañas con sus propiedades y acciones requeridas
  public tabs = [
    {
      id: 'por_notificar',
      label: 'Por Notificar',
      icon: 'bi-exclamation-triangle-fill',
      roles: ['NOTIFICADOR', 'SUPERVISOR_NOTIFICACION'],
    },
    {
      id: 'por_revision',
      label: 'Por Revisión',
      icon: 'bi-search',
      roles: ['SUPERVISOR_NOTIFICACION', 'AUTORIZADOR_INTEGRACION'],
    },
    {
      id: 'notificadas',
      label: 'Notificadas',
      icon: 'bi-pencil-square',
      roles: ['AUTORIZADOR_INTEGRACION', 'VALIDADOR_PROCESO'],
    }
  ];
  
  constructor() { }

  ngOnInit(): void {
    // Establecer la pestaña activa por defecto al iniciar el componente
    if (this.tabs.length > 0) {
      this.activeTab = this.tabs[0].id;
    }
  }

  // Método para establecer la pestaña activa
  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }


}
