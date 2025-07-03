import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { ConfirmacionComponent } from '../../../commons/confirmacion/confirmacion.component';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AmPmPipe } from '../../../pipes/ampm.pipe';
import { IFaseEvaluacionInasistencia, ISolicitudControlAsistenciaResumen, ITablaRecepcionAsistencia } from '../../solicitud-control-asistencia.model';
import { SolicitudControlAsistenciaService } from '../../service/solicitud-control-asistencia.service';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { InasistenciaFaseEvaluacionComponent } from '../../modals/inasistencia-fase-evaluacion/inasistencia-fase-evaluacion.component';
import { from, of } from 'rxjs';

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

  /** Indica el número de página actual para la paginación. */
  public page = 1;

  /** Indica el número de elementos por página para la paginación. */
  public pageSize = 6;

  /** Lista de pruebas de evaluacion. */
  public ListiTablaRecepcionAsistencia: ITablaRecepcionAsistencia[] =[];

  /** Indica el id de la solicitud de evaluación. */
  public solicitud !: ISolicitudControlAsistenciaResumen;

  /** Indica el actual programa de fase de evaluación. */
  public currentProgramaFaseEvaluacion !: IFaseEvaluacionInasistencia

    /** Referencia al componente de confirmación. */
    @ViewChild('confirmDialog')
    public confirmDialog!: ConfirmacionComponent;


  /**
   * Bandera para mostrar el modal.
   */
  public mostrarModal = false;

  public myFormulario !: FormGroup;

  public readonly: boolean = false;

  @Output() enviarDatos = new EventEmitter<any>();

  /**
   * Constructor de la clase.
   * @param solicitudControlAsistenciaService Servicio del control de asistencia.
   * @param toastService Servicio de notificaciones.
   */
  constructor(
    private fb: FormBuilder,
    private solicitudControlAsistenciaService: SolicitudControlAsistenciaService,
    private toastService: NotificacionService) {
    this.solicitudControlAsistenciaService.cambioPruebas$.subscribe(cambio => {
      if (cambio) {
        this.cargarInformacionTablasRecepcion();
      }
    });
  }


  @Input('solicitud')
  set setEvaluacion(solicitud: ISolicitudControlAsistenciaResumen) {
    this.solicitud = solicitud;
    this.cargarInformacionTablasRecepcion();
  }

  /**
   * Funcion para que se recarguen las tablas 
   */
  public cargarInformacionTablasRecepcion(){
    this.solicitudControlAsistenciaService.getTablasRecepcionPorRealizarAsistencia(this.solicitud.idSolicitudEvaluacion).subscribe({
      next: (resp) => {
        this.ListiTablaRecepcionAsistencia = resp;
      }
    });
  }

  /**
   * Maneja el evento de clic en el botón de asistencia.
   * @param solicitud Solicitud de control de asistencia.
   */
  public verInasistencia(programaFaseEvaluacion: ITablaRecepcionAsistencia) {
    const messageConfirm = `Ver la inasistencia a la prueba de evaluación ${programaFaseEvaluacion.dsFaseEvaluacion} del servidor público con RFC ${this.solicitud.rfcServidorPublico}?`;
          from(this.confirmDialog.confirm(messageConfirm)).subscribe(confirmado => {
            if (confirmado == true) {
              this.mostrarModal = true;
              this.solicitudControlAsistenciaService.getInasistenciaById(programaFaseEvaluacion.idFaseEvaluacion).subscribe(
                (result: IFaseEvaluacionInasistencia) => {
                  this.currentProgramaFaseEvaluacion = result;
                  this.llenaFormulario(this.currentProgramaFaseEvaluacion);
                });
              return of(null);
            } else {
              return of(null);
            }
          });
    };

  public llenaFormulario(valores: IFaseEvaluacionInasistencia){
    this.myFormulario = this.fb.group({
      idJustifcacionInasistencia: [null],
      idFaseEvaluacion: [null],
      dsJustificacion: [null],
      idTipoInasistencia: [null],
      dsTipoInasistencia: [null]
    });
    this.myFormulario.patchValue(valores);
    this.myFormulario.disable();
  }

  /**
   * Cierra el modal de cancelación.
   */
  public cerrarModal() {
    this.mostrarModal = false;
  }

}
