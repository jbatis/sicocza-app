import { CommonModule } from '@angular/common';
import { Component, Input, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmacionComponent } from '../../../commons/confirmacion/confirmacion.component';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AmPmPipe } from '../../../pipes/ampm.pipe';
import { IFaseEvaluacionInasistencia, IFaseEvaluacionInasistenciaV2, IProgramaFaseEvaluacion, ISolicitudControlAsistenciaResumen, ISolicitudControlAsistenciaResumenV2, ITablaRecepcionAsistencia} from '../../solicitud-control-asistencia.model';
import { SolicitudControlAsistenciaService } from '../../service/solicitud-control-asistencia.service';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { from, of } from 'rxjs';
import { InasistenciaFaseEvaluacionComponent } from '../../modals/inasistencia-fase-evaluacion/inasistencia-fase-evaluacion.component';

@Component({
  selector: 'app-recepcion-programada',
  imports: [
    CommonModule,
    FormsModule,
    ConfirmacionComponent,
    NotificacionComponent,
    NgxPaginationModule,
    AmPmPipe,
    InasistenciaFaseEvaluacionComponent
  ],
  templateUrl: './recepcion-programada.component.html',
  styleUrl: './recepcion-programada.component.css'
})
export class RecepcionProgramadaComponent {

  /**
   * Referencia al componente de confirmación.
   */
  @ViewChild('confirmDialog')
  public confirmDialog!: ConfirmacionComponent;

  /**
   * Indica el número de página actual para la paginación.
   */
  public page = 1;

  /**
   * Indica el número de elementos por página para la paginación.
   */
  public pageSize = 100;

  /**
   * Lista de pruebas de evaluacion.
   */
  public lstProgramaFaseEvaluacion: IProgramaFaseEvaluacion[] = [];

  public ListiTablaRecepcionAsistencia: ITablaRecepcionAsistencia[] = [];

  /**
   * Indica el id de la solicitud de evaluación.
   */
  /* public solicitud !: ISolicitudControlAsistenciaResumen; */
  public solicitud !: ISolicitudControlAsistenciaResumenV2;

  /**
   * Indica el actual programa de fase de evaluación.
   */
  /* public currentProgramaFaseEvaluacion !: IProgramaFaseEvaluacion */
  public currentProgramaFaseEvaluacion !: ITablaRecepcionAsistencia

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
  }

  @Input('solicitud')
  /* set setEvaluacion(solicitud: ISolicitudControlAsistenciaResumen) { */
  set setEvaluacion(solicitud: ISolicitudControlAsistenciaResumenV2) {
    this.solicitud = solicitud;
   /*  this.recargarDatos(); */
   this.cargarInformacionTablasRecepcion();
  }


  public cargarInformacionTablasRecepcion(){
    this.solicitudControlAsistenciaService.getTablasRecepcionAsistencia(this.solicitud.idSolicitudEvaluacion).subscribe({
      next: (resp) => {
        this.ListiTablaRecepcionAsistencia = resp;
      }
    });
  }


  /**
   * Recarga los datos de la lista de pruebas del control de asistencia.
   */
  private recargarDatos() {
    if (this.solicitud) {
      this.solicitudControlAsistenciaService.getAllPruebasEvaluacionByIdSolicitudEstatus(
        this.solicitud.idSolicitudEvaluacion, "PENDIENTE").subscribe({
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
   * Maneja el evento confirmar la asistencia.
   * @param programaFaseEvaluacion Fase de evaluación.
   */
  /* public confirmarAsistencia(programaFaseEvaluacion: IProgramaFaseEvaluacion) { */
  public confirmarAsistencia(programaFaseEvaluacion: ITablaRecepcionAsistencia) {
    if (this.solicitud != null && this.solicitud.idSolicitudEvaluacion != null) {
      const messageConfirm = `Está seguro de registrar la asistencia de la prueba de evaluación ${programaFaseEvaluacion.dsFaseEvaluacion} del servidor público con RFC ${this.solicitud.rfcServidorPublico}?`;
      from(this.confirmDialog.confirm(messageConfirm)).subscribe(confirmado => {
        if (confirmado == true) {
          /* this.solicitudControlAsistenciaService.postAsignarAsistencia( */
          this.solicitudControlAsistenciaService.postAsignarAsistenciaV2(
            this.solicitud.idSolicitudEvaluacion, programaFaseEvaluacion.idFaseEvaluacion).subscribe({
            next: (result) => {
              const message = `Se ha registrado correctamente la asistencia`;
              this.toastService.show(message, 'success');
              /* this.recargarDatos(); */
              this.cargarInformacionTablasRecepcion();
              this.solicitudControlAsistenciaService.notificarCambioPruebas(true);
            },
            error: (e: any) => {
              if (e.error && e.error.message) {
                this.toastService.show(e.error.message, 'error');
              } else {
                this.toastService.show("Error al asignar el control de asistencia", 'error');
              }
            }
          });
          return of(null);
        } else {
          return of(null);
        }
      });
    }
  }

  /**
   * Maneja el evento confirmar la inasistencia.
   * @param programaFaseEvaluacion Fase de evaluación.
   */
  /* public confirmarInasistencia(programaFaseEvaluacion: IProgramaFaseEvaluacion) { */
  public confirmarInasistencia(programaFaseEvaluacion: ITablaRecepcionAsistencia) {
    if (this.solicitud != null && this.solicitud.idSolicitudEvaluacion != null) {
      const messageConfirm = `Está seguro de registrar la inasistencia de la prueba de evaluación ${programaFaseEvaluacion.dsFaseEvaluacion} del servidor público con RFC ${this.solicitud.rfcServidorPublico}?`;
      from(this.confirmDialog.confirm(messageConfirm)).subscribe(confirmado => {
        if (confirmado == true) {
          this.mostrarModal = true;
          this.currentProgramaFaseEvaluacion = programaFaseEvaluacion;
          return of(null);
        } else {
          return of(null);
        }
      });
    }
  }

  /**
   * Cierra el modal de cancelación.
   */
  public cerrarModal() {
    this.mostrarModal = false;
  }

  /**
   * Maneja el evento de asignar la inasistencia.
  */
  /* public recibirDatos(faseEvaluacionInasistencia: IFaseEvaluacionInasistencia) { */
  public recibirDatos(faseEvaluacionInasistencia: IFaseEvaluacionInasistenciaV2) {
    console.log("faseEvaluacionInasistencia:" + JSON.stringify(faseEvaluacionInasistencia));
    /* this.solicitudControlAsistenciaService.postAsignarInasistencia( */
    this.solicitudControlAsistenciaService.postAsignarInasistenciaV2(faseEvaluacionInasistencia).subscribe({
      next: (result) => {
        const message = `Se ha registrado correctamente la inasistencia`;
        this.toastService.show(message, 'success');
        /* this.recargarDatos(); */
        this.cargarInformacionTablasRecepcion();
        this.solicitudControlAsistenciaService.notificarCambioPruebas(true);
      },
      error: (e: any) => {
        if (e.error && e.error.message) {
          this.toastService.show(e.error.message, 'error');
        } else {
          this.toastService.show("Error al registrar la inasistencia", 'error');
        }
      }
    });
  }

}
