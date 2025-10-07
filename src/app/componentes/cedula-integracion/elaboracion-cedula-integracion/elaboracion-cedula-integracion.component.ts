import { Component } from '@angular/core';
import { DatosEvaluadoComponent } from '../../commons/datos-evaluado/datos-evaluado.component';
import { EstatusIntegracionComponent } from './components/estatus-integracion/estatus-integracion.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-elaboracion-cedula-integracion',
  imports: [
    CommonModule,
    DatosEvaluadoComponent,
    EstatusIntegracionComponent
  ],
  templateUrl: './elaboracion-cedula-integracion.component.html',
  styleUrls: ['./elaboracion-cedula-integracion.component.css']
})
export class ElaboracionCedulaIntegracionComponent {

  public activeTab: string = 'captura';
  public tabs = [
    {
      id: 'captura',
      label: 'Captura de Cédula',
      icon: 'bi-exclamation-triangle-fill'
    },
    {
      id: 'investigacion',
      label: 'Investigación',
      icon: 'bi-pencil-square'
    },
    {
      id: 'antecedentes',
      label: 'Antecedentes',
      icon: 'bi-search'
    }
  ];

  constructor() { }

  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }


}
