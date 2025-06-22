import { Component, inject, OnChanges, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { TurnadoShareDataService } from './turnado.share.data.service';
import { FaseEvaluacionService } from '../../service/fase-evaluacion.service';

@Component({
  selector: 'app-turnado',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './turnado.component.html',
  styleUrl: './turnado.component.css'
})
export class TurnadoComponent implements OnInit  {

  public evaluacion: string | null = '';

  public numtTareasPorTurnar: number = 0;
  public numtTareasTurnadas: number = 0;

  constructor(
    private turnadoShareDataService: TurnadoShareDataService,
    private faseEvaluacionService: FaseEvaluacionService) { }

  ngOnInit(): void {
    this.evaluacion = this.turnadoShareDataService.prueba;
    this.actualizarValores();

    this.faseEvaluacionService.cambioCifras$.subscribe(
      cambio => {
        if (cambio) {
          this.actualizarValores();
        }
    });
  }

  public actualizarValores(): void {
    console.log('TurnadoComponent - actualizarValores para');
    if (this.evaluacion) {
      const idTipoPrueba = this.turnadoShareDataService.idTipoPrueba;
      this.faseEvaluacionService.getEvaluacionesPorPruebaTurnar(idTipoPrueba)
        .subscribe(response => {
          const evaluaciones = response.body ?? [];
          const tareasPendientes = evaluaciones.filter(item => item.idEvaluador == null);
          const tareasAsignadas = evaluaciones.filter(item => item.idEvaluador != null);
          this.faseEvaluacionService.doNotificaDistribucionPruebasTurnadas({
            pruebasEvaluacionAsignadas: tareasAsignadas,
            pruebasEvaluacionPendientes: tareasPendientes
          })
          this.numtTareasPorTurnar = tareasPendientes.length;
          this.numtTareasTurnadas = tareasAsignadas.length;
        });
    }
  }

}
