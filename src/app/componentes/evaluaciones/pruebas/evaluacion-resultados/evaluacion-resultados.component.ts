import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { EvaluacionResultadosService } from '../../service/evaluacion-resultados.service';
import { IDatosEvaluacionResultados, TipoCedulaProcesar } from './models/evaluacion-resultados.model';
import { AlertaRiesgoComponent } from './alerta-riesgo/alerta-riesgo.component';
import { TieneAccesoDirective } from '../../../commons/directives/tiene-acceso.directive';
import { PerfilService } from '../../../../login/componentes/perfil.service';
import { BusquedaCedulasComponent } from './capturaCedula/busqueda-cedulas/busqueda-cedulas.component';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-evaluacion-resultados',
  imports: [
    CommonModule,
    AlertaRiesgoComponent,
    TieneAccesoDirective,
    BusquedaCedulasComponent
  ],
  templateUrl: './evaluacion-resultados.component.html',
  styleUrl: './evaluacion-resultados.component.css'
})
export class EvaluacionResultadosComponent implements OnInit, OnDestroy {

  public activeTab = '';
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;

  public capturaCedula: TipoCedulaProcesar = TipoCedulaProcesar.CAPTURA_CEDULA;
  public cedulaSupervision: TipoCedulaProcesar = TipoCedulaProcesar.CEDULA_SUPERVISION;
  public cedulaRevision: TipoCedulaProcesar = TipoCedulaProcesar.CEDULA_REVISION;

  private evaluacionResultadosService: EvaluacionResultadosService = inject(EvaluacionResultadosService);
  private destroy$ = new Subject<void>();


  constructor(private perfilService: PerfilService) { }

  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  ngOnInit(): void {
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$
    .pipe(takeUntil(this.destroy$))
    .subscribe(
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
    this.destroy$.next();
    this.destroy$.complete();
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
      label: 'Revisión de Cédula',
      icon: 'bi-search',
      accion: { componente: 'ALERTA_RIESGO', acciones: ['revision_cedula'] },
    },
    {
      id: 'supervision',
      label: 'Supervisión de Cédula',
      icon: 'bi-eye-fill',
      accion: { componente: 'ALERTA_RIESGO', acciones: ['supervision_cedula'] },
    },
  ];


}
