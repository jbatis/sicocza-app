import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { EstatusFlujo } from '../../commons/enums/estatus.flujo.enum';
import { filter, forkJoin, Subscription } from 'rxjs';

@Component({
  selector: 'app-solicitud-evaluacion',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './solicitud-evaluacion.component.html',
  styleUrl: './solicitud-evaluacion.component.css'
})
export class SolicitudEvaluacionComponent implements OnInit, OnDestroy {

  constructor(private solicitudEvaluacionService: SolicitudEvaluacionServiceService, private router: Router) { }

  private routerSubscription!: Subscription;
  public numtTareasPorProgramar: number = 0;
  public numtTareasProgramadas: number = 0;

  ngOnInit(): void {
    this.doInitSolicitides()
    this.routerSubscription = this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        filter(() => this.router.url === '/solicitud-evaluacion/por-programar')
      )
      .subscribe(() => {
        this.doInitSolicitides();
      });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  public doInitSolicitides(): void {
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
