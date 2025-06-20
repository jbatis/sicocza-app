import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { filter, forkJoin, Subscription } from 'rxjs';

@Component({
  selector: 'app-solicitud-evaluacion',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './solicitud-evaluacion.component.html',
  styleUrl: './solicitud-evaluacion.component.css'
})
export class SolicitudEvaluacionComponent implements OnInit, OnDestroy {

  constructor(
    private solicitudEvaluacionService: SolicitudEvaluacionServiceService, 
    private router: Router) { }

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
    forkJoin({
      solicitudesPorProgramar: this.solicitudEvaluacionService.getSolicitudesPorProgramar(),
      solicitudesProgramadas: this.solicitudEvaluacionService.getSolicitudesProgramadas()
    }).subscribe( ({solicitudesPorProgramar, solicitudesProgramadas}) => {
      this.numtTareasPorProgramar = solicitudesPorProgramar.length;
      this.numtTareasProgramadas = solicitudesProgramadas.length;
      this.solicitudEvaluacionService.setTareasPorProgramar(solicitudesPorProgramar);
      this.solicitudEvaluacionService.setTareasProgramadas(solicitudesProgramadas);
    })
  }

}
