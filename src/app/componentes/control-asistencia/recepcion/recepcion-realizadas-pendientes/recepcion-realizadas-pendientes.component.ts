import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmacionComponent } from '../../../commons/confirmacion/confirmacion.component';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AmPmPipe } from '../../../pipes/ampm.pipe';
import { IProgramaFaseEvaluacion, ISolicitudControlAsistenciaResumen,ISolicitudControlAsistenciaResumenV2 } from '../../solicitud-control-asistencia.model';
import { SolicitudControlAsistenciaService } from '../../service/solicitud-control-asistencia.service';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { InasistenciaFaseEvaluacionComponent } from '../../modals/inasistencia-fase-evaluacion/inasistencia-fase-evaluacion.component';

@Component({
  selector: 'app-recepcion-realizadas-pendientes',
  imports: [
    CommonModule,
    FormsModule,
    ConfirmacionComponent,
    NotificacionComponent,
    NgxPaginationModule,
    AmPmPipe,
    InasistenciaFaseEvaluacionComponent
  ],
  templateUrl: './recepcion-realizadas-pendientes.component.html',
  styleUrl: './recepcion-realizadas-pendientes.component.css'
})
export class RecepcionRealizadasPendientesComponent {

  /**
   * Indica el número de página actual para la paginación.
   */
  public page = 1;

  /**
   * Indica el número de elementos por página para la paginación.
   */
  public pageSize = 10;

  /**
   * Lista de pruebas de evaluacion.
   */
  public lstProgramaFaseEvaluacion: IProgramaFaseEvaluacion[] = [];

  /**
   * Indica el id de la solicitud de evaluación.
   */
  /* public solicitud !: ISolicitudControlAsistenciaResumen; */
  public solicitud !: ISolicitudControlAsistenciaResumenV2;

  /**
   * Indica el actual programa de fase de evaluación.
   */
  public currentProgramaFaseEvaluacion !: IProgramaFaseEvaluacion

  /**
   * Bandera para mostrar el modal.
   */
  public mostrarModal = false;

  /**
   * Constructor de la clase.
   * @param solicitudControlAsistenciaService Servicio del control de asistencia.
   * @param toastService Servicio de notificaciones.
   */
  constructor(
    private solicitudControlAsistenciaService: SolicitudControlAsistenciaService,
    private toastService: NotificacionService) {
    this.solicitudControlAsistenciaService.cambioPruebas$.subscribe(cambio => {
      if (cambio) {
        this.recargarDatos();
      }
    });
  }


  @Input('solicitud')
  /* set setEvaluacion(solicitud: ISolicitudControlAsistenciaResumen) { */
  set setEvaluacion(solicitud: ISolicitudControlAsistenciaResumenV2) {
    this.solicitud = solicitud;
    this.recargarDatos();
  }

  /**
   * Recarga los datos de la lista de pruebas del control de asistencia.
   */
  private recargarDatos() {
    if (this.solicitud) {
      this.solicitudControlAsistenciaService.getAllPruebasEvaluacionByIdSolicitudEstatus(
        this.solicitud.idSolicitudEvaluacion, "REALIZADAS_POR_REALIZAR").subscribe({
        next: (value) => {
          this.lstProgramaFaseEvaluacion = value;
        },
        error: (e: any) => {
          if (e.error && e.error.message) {
            this.toastService.show(e.error.message, 'error');
          } else {
            this.toastService.show("Error al validar al candidato", 'error');
          }
        }
      });
    }
  }

  /**
   * Maneja el evento de clic en el botón de asistencia.
   * @param solicitud Solicitud de control de asistencia.
   */
  public verInasistencia(programaFaseEvaluacion: IProgramaFaseEvaluacion) {
    this.currentProgramaFaseEvaluacion = programaFaseEvaluacion;
    this.mostrarModal = true;
  }

  /**
   * Cierra el modal de cancelación.
   */
  public cerrarModal() {
    this.mostrarModal = false;
  }

}
