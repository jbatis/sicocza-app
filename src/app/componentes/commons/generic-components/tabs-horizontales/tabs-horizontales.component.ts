import { Component, Input, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabsGenericoModel } from '../../models/combo.model';
import { ReactiveFormsModule } from '@angular/forms';
import { IDatosEvaluacionResultados } from '../../../evaluaciones/pruebas/evaluacion-resultados/models/evaluacion-resultados.model';
import { EvaluacionResultadosService } from '../../../evaluaciones/service/evaluacion-resultados.service';
import { ServicesCommonsService } from '../../service/services-commons.service';

@Component({
  selector: 'app-tabs-horizontales',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tabs-horizontales.component.html',
  styleUrl: './tabs-horizontales.component.css'
})
export class TabsHorizontalesComponent implements OnInit {
  
  // defines algun tab por default
  public activeTab!:string;

  @Input()
  public listaDeTabsDestino: TabsGenericoModel[] = [];

  //
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;
  //
  private evaluacionResultadosService: EvaluacionResultadosService = inject(EvaluacionResultadosService);

  constructor(private commonServices: ServicesCommonsService){}

  // aqui agrego el valor de activo al tab que se selecciona y a los demas false
  public setActiveTab(tab: string){
    this.activeTab = tab;
    this.listaDeTabsDestino = this.listaDeTabsDestino.map((actTab) => {
      if(actTab.activo === true){
        return {...actTab,activo: true}
      }
      return {...actTab,activo: false}
    });

    this.commonServices.setTabsValores(this.listaDeTabsDestino);
  }

  // se define activa la tab que tenga true en la lista
  public getActiveTab(){
    let activTab = this.listaDeTabsDestino.find(obj => obj.activo = true)?.identificador;
    if(activTab){
      this.activeTab = activTab;
    }
    return this.activeTab;
  }

  // se consume el observable que contiene los nombres de los modulos
  public getInformacionModulos(){
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$.subscribe(
      datos => {
        if (datos) {
          this.datosEvaluacionResultados = datos;
        }
      }
    );
  }

  // al cargar el componente 
  ngOnInit(): void {
    this.getActiveTab();
  }
}
