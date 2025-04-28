import { Component, inject, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { TurnadoShareDataService } from './turnado.share.data.service';
import { FaseEvaluacionService } from '../../service/fase-evaluacion.service';

@Component({
  selector: 'app-turnado',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './turnado.component.html',
  styleUrl: './turnado.component.css'
})
export class TurnadoComponent  {

  public evaluacion: string | null = '';

  public numtTareasPorTurnar: number = 0;

  public numtTareasTurnadas: number = 0;

  constructor(private turnadoShareDataService: TurnadoShareDataService,
    private faseEvaluacionService: FaseEvaluacionService
  ) {
    this.evaluacion = this.turnadoShareDataService.prueba;
    this.actualizarValores();

    this.faseEvaluacionService.cambioCifras$.subscribe(cambio => {
      if (cambio) {
        this.actualizarValores();
      }
    });
  }

  public actualizarValores(): void {
    if (this.evaluacion) {
      this.faseEvaluacionService.getResumenFaseEvaluacion(this.evaluacion?.toUpperCase() as string).subscribe((response) => {
        this.numtTareasPorTurnar = response.porTurnar;
        this.numtTareasTurnadas = response.porReTurnar;
      });
    }
  }

}
