import { Component, OnInit } from '@angular/core';
import { IDatosEvaluacionResultados } from '../evaluaciones/pruebas/evaluacion-resultados/models/evaluacion-resultados.model';
import { CommonModule } from '@angular/common';
import { BuscaPorTipoCedulaIntegracionComponent } from './busca-por-tipo-cedula-integracion/busca-por-tipo-cedula-integracion.component';
import { EstatusCedulaIntegracion } from './models/cedula-integracion.model';
import { TienePerfilDirective } from '../commons/directives/tiene-perfil.directive';

@Component({
  selector: 'app-cedula-integracion',
  imports: [
    CommonModule,
    BuscaPorTipoCedulaIntegracionComponent,
    TienePerfilDirective
  ],
  templateUrl: './cedula-integracion.component.html',
  styleUrls: ['./cedula-integracion.component.css']
})
export class CedulaIntegracionComponent implements OnInit {
  
    public activeTab = '';

    // Variable para almacenar el estatus y/o comportamiento de la captura de la cédula.
    public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;
  
    public elaboracionCedula: EstatusCedulaIntegracion = EstatusCedulaIntegracion.CEDULA_ELABORACION;
    public revisionCedula: EstatusCedulaIntegracion = EstatusCedulaIntegracion.CEDULA_REVISION;
    public autorizacionCedula: EstatusCedulaIntegracion = EstatusCedulaIntegracion.CEDULA_AUTORIZACION;
    public validacionCedula: EstatusCedulaIntegracion = EstatusCedulaIntegracion.CEDULA_VALIDACION;

    // Definición de las pestañas con sus propiedades y acciones requeridas
    public tabs = [
      {
        id: 'elaboracion',
        label: 'Elaboracion',
        icon: 'bi-exclamation-triangle-fill',
        roles: ['INTEGRADOR', 'SUPERVISOR_INTEGRACION', 'AUTORIZADOR_INTEGRACION', 'COORDINADOR'],
      },
      {
        id: 'revision',
        label: 'Revisión de Cédula',
        icon: 'bi-search',
        roles: ['SUPERVISOR_INTEGRACION', 'AUTORIZADOR_INTEGRACION', 'COORDINADOR'],
      },
      {
        id: 'autorizacion',
        label: 'Autorización de Cédula',
        icon: 'bi-pencil-square',
        roles: ['SUPERVISOR_INTEGRACION', 'AUTORIZADOR_INTEGRACION', 'COORDINADOR'],
      },
      {
        id: 'validacion',
        label: 'Validación de Cédula',
        icon: 'bi-eye-fill',
        roles: ['AUTORIZADOR_INTEGRACION', 'VALIDADOR_PROCESO'],
      },
    ];

    // Método para establecer la pestaña activa
    public setActiveTab(tab: string): void {
      this.activeTab = tab;
    }

    constructor() { }

    ngOnInit(): void {
      // Establecer la pestaña activa por defecto al iniciar el componente
      if (this.tabs.length > 0) {
        this.activeTab = this.tabs[0].id;
      }
    }

}
