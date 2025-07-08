import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { EvaluacionResultadosService } from '../../service/evaluacion-resultados.service';
import { IDatosEvaluacionResultados } from './models/evaluacion-resultados.model';
import { AlertaRiesgoComponent } from './alerta-riesgo/alerta-riesgo.component';

@Component({
  selector: 'app-evaluacion-resultados',
  imports: [CommonModule, AlertaRiesgoComponent],
  templateUrl: './evaluacion-resultados.component.html',
  styleUrl: './evaluacion-resultados.component.css'
})
export class EvaluacionResultadosComponent implements OnInit,OnDestroy {

  public activeTab = 'riesgo';
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;

  private evaluacionResultadosService: EvaluacionResultadosService = inject(EvaluacionResultadosService);

  constructor() { }

  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  ngOnInit(): void {
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$.subscribe(
      datos => {
        if (datos) {
          this.activeTab = 'riesgo'; 
          this.datosEvaluacionResultados = datos;
        }
      }
    );
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
  }

}
