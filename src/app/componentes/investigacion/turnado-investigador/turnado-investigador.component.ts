import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { TurnadoIvestigadorService } from '../service/turnado-ivestigador.service';
import { TieneAccesoDirective } from '../../commons/directives/tiene-acceso.directive';

@Component({
  selector: 'app-turnado-investigador',
  imports: [RouterOutlet, RouterModule, TieneAccesoDirective],
  templateUrl: './turnado-investigador.component.html',
  styleUrl: './turnado-investigador.component.css'
})
export class TurnadoInvestigadorComponent {

  public numtTareasPorTurnar: number = 0;
  public numtTareasTurnadas: number = 0;

  constructor(private turnadoIvestigadorService: TurnadoIvestigadorService) { }

  ngOnInit(): void {
    this.actualizarValores();
    // Suscribirse a los cambios en la distribución de los servidores públicos turnados a investigadores
    this.turnadoIvestigadorService.cambioCifras$
    .subscribe(
      cambio => {
        if (cambio) {
          this.actualizarValores();
        }
    });
  }

  public actualizarValores(): void {
    this.turnadoIvestigadorService.getPruebasListasToProcesarTurnado()
      .subscribe(response => {
        const evaluaciones = response.body ?? [];
        const spPendientes = evaluaciones.filter(item => item.idInvestigadorAntecedente == null);
        const spAsignados = evaluaciones.filter(item => item.idInvestigadorAntecedente != null);
        this.turnadoIvestigadorService.doNotificaDistribucionSPTurnado({
          servidorPublicoTurnadoAsignado: spAsignados,
          servidorPublicoTurnadoPendiente: spPendientes
        })
        this.numtTareasPorTurnar = spPendientes.length;
        this.numtTareasTurnadas = spAsignados.length;
      });
  }

}
