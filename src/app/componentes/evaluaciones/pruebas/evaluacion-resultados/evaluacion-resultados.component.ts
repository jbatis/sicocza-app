import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { EvaluacionResultadosService } from '../../service/evaluacion-resultados.service';
import { IDatosEvaluacionResultados } from './models/evaluacion-resultados.model';
import { AlertaRiesgoComponent } from './alerta-riesgo/alerta-riesgo.component';
import { TieneAccesoDirective } from '../../../commons/directives/tiene-acceso.directive';
import { PerfilService } from '../../../../login/componentes/perfil.service';

@Component({
  selector: 'app-evaluacion-resultados',
  imports: [CommonModule, AlertaRiesgoComponent, TieneAccesoDirective],
  templateUrl: './evaluacion-resultados.component.html',
  styleUrl: './evaluacion-resultados.component.css'
})
export class EvaluacionResultadosComponent implements OnInit, OnDestroy {

  public activeTab = '';
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;

  private evaluacionResultadosService: EvaluacionResultadosService = inject(EvaluacionResultadosService);

  constructor(private perfilService: PerfilService) { }

  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  ngOnInit(): void {
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$.
    subscribe(
      datos => {
        if (datos) { 
          this.datosEvaluacionResultados = datos;
        }
      }
    );
    for (let tab of this.tabs) {
      const { componente, acciones } = tab.accion;
      if (this.perfilService.hasAnyAccion(componente, acciones)) {
        this.activeTab = tab.id;
        break;
      }
    }
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
  }

  public tabs = [
    {
      id: 'riesgo',
      label: 'Alerta de riesgo',
      icon: 'bi-exclamation-triangle-fill',
      accion: { componente: 'ALERTA_RIESGO', acciones: ['captura_alerta'] },
    },
    {
      id: 'cedula',
      label: 'Captura de Cédula',
      icon: 'bi-pencil-square',
      accion: { componente: 'ALERTA_RIESGO', acciones: ['captura_cedula'] },
    },
    {
      id: 'revision',
      label: 'Revisión',
      icon: 'bi-search',
      accion: { componente: 'ALERTA_RIESGO', acciones: ['revision_cedula'] },
    },
    {
      id: 'supervision',
      label: 'Supervisión',
      icon: 'bi-eye-fill',
      accion: { componente: 'ALERTA_RIESGO', acciones: ['supervision_cedula'] },
    },
  ];


}
