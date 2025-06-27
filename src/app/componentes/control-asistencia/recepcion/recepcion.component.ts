import { Component } from '@angular/core';
import { RecepcionProgramadaComponent } from './recepcion-programada/recepcion-programada.component';
import { Router } from '@angular/router';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { ISolicitudControlAsistenciaResumen,ISolicitudControlAsistenciaResumenV2 } from '../solicitud-control-asistencia.model';
import { RecepcionRealizadasPendientesComponent } from './recepcion-realizadas-pendientes/recepcion-realizadas-pendientes.component';

@Component({
  selector: 'app-recepcion',
  imports: [
    RecepcionProgramadaComponent,
    RecepcionRealizadasPendientesComponent
  ],
  templateUrl: './recepcion.component.html',
  styleUrl: './recepcion.component.css'
})
export class RecepcionComponent {

  /**
   * Indica la solicitud de control de asistencia.
   */
  /* public solicitud !: ISolicitudControlAsistenciaResumen; */
  public solicitud !: ISolicitudControlAsistenciaResumenV2;

  /**
   * Constructor de la clase ControlAsistenciaComponent.
   * @param router Servicio de ruteo.
   * @param solicitudControlAsistenciaService Servicio del control de asistencia.
   * @param toastService Servicio de notificaciones.
   */
  constructor(private router: Router,
    private toastService: NotificacionService) {
      const state = this.router.getCurrentNavigation()?.extras.state;

      if (!state) {
        this.router.navigate(['/control-asistencia']);
        return;
      }

      if (!state['solicitud']) {
        this.router.navigate(['/control-asistencia']);
        return;
      }

      this.solicitud = state['solicitud'];
      console.log(this.solicitud);
    }

  /**
   * Maneja el evento de regreso al controla de asistencia.
   */
  public regresar() {
    this.router.navigate(['/control-asistencia']);
  }

}
