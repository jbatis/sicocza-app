import { Component } from '@angular/core';
import { IDatosEvaluacionResultados } from '../evaluaciones/pruebas/evaluacion-resultados/models/evaluacion-resultados.model';
import { CommonModule } from '@angular/common';
import { BuscaPorTipoCedulaIntegracionComponent } from './busca-por-tipo-cedula-integracion/busca-por-tipo-cedula-integracion.component';
import { EstatusCedulaIntegracion } from './models/cedula-integracion.model';

@Component({
  selector: 'app-cedula-integracion',
  imports: [
    CommonModule,
    BuscaPorTipoCedulaIntegracionComponent
  ],
  templateUrl: './cedula-integracion.component.html',
  styleUrls: ['./cedula-integracion.component.css']
})
export class CedulaIntegracionComponent {
  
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
        accion: { componente: 'CEDULA_INTEGRACION', acciones: ['elaboracion_cedula'] },
      },
      {
        id: 'revision',
        label: 'Revisión de Cédula',
        icon: 'bi-search',
        accion: { componente: 'CEDULA_INTEGRACION', acciones: ['revision_cedula'] },
      },
      {
        id: 'autorizacion',
        label: 'Autorización de Cédula',
        icon: 'bi-pencil-square',
        accion: { componente: 'CEDULA_INTEGRACION', acciones: ['autorizacion_cedula'] },
      },
      {
        id: 'validacion',
        label: 'Validación de Cédula',
        icon: 'bi-eye-fill',
        accion: { componente: 'CEDULA_INTEGRACION', acciones: ['validacion_cedula'] },
      },
    ];

    // Método para establecer la pestaña activa
    public setActiveTab(tab: string): void {
      this.activeTab = tab;
    }



}
