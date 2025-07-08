import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabsGenericoModel } from '../../models/combo.model';

@Component({
  selector: 'app-tabs-horizontales',
  imports: [CommonModule],
  templateUrl: './tabs-horizontales.component.html',
  styleUrl: './tabs-horizontales.component.css'
})
export class TabsHorizontalesComponent implements OnInit {
  
  // defines algun tab por default
  public activeTab = 'riesgo';

  @Input()
  public listaDeTabs: TabsGenericoModel[] = [];

  // se construllen los tabs vacios
  public setEtiquetasNav(){
    this.listaDeTabs = [
      {identificador:'riesgo', etiqueta:'Alerta de riesgo', activo: false},
      {identificador:'cedula', etiqueta:'Captura de Cédula', activo: false},
      {identificador:'revision', etiqueta:'Revisión', activo: false},
      {identificador:'supervision', etiqueta:'Supervisión', activo: false},
      {identificador:'otro', etiqueta:'otro', activo: false},
    ];
  }

  public setActiveTab(tab: string){
    this.activeTab = tab; 
  }


  ngOnInit(): void {
    this.setEtiquetasNav();
  }
}
