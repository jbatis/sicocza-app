import { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { FlujoSolicitudEvaluacion } from '../solicitud-evaluacion.model';
import { EstatusFlujo } from '../../commons/enums/estatus.flujo.enum';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-solicitud-evaluacion',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './solicitud-evaluacion.component.html',
  styleUrl: './solicitud-evaluacion.component.css'
})
export class SolicitudEvaluacionComponent implements OnInit {

  constructor(private solicitudEvaluacionService: SolicitudEvaluacionServiceService) { }

  public numtTareasPorProgramar: number = 0;
  public numtTareasProgramadas: number = 0;


  ngOnInit(): void {
    const tipoFlujoPorAtender = EstatusFlujo.POR_ATENDER;
    const tipoFlujoProgramada = EstatusFlujo.PROGRAMADA;
    forkJoin({
      tareasPorProgramar: this.solicitudEvaluacionService.getFlujoSolicitudEvaluacionByEstatus(tipoFlujoPorAtender),
      tareasProgramadas: this.solicitudEvaluacionService.getFlujoSolicitudEvaluacionByEstatus(tipoFlujoProgramada)
    }).subscribe(({ tareasPorProgramar, tareasProgramadas }) => {
      this.numtTareasPorProgramar = tareasPorProgramar.length;
      this.numtTareasProgramadas = tareasProgramadas.length;
      this.solicitudEvaluacionService.setTareasPorProgramar(tareasPorProgramar);
      this.solicitudEvaluacionService.setTareasProgramadas(tareasProgramadas);
    });
  }

}
