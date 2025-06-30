import { CommonModule } from '@angular/common';
import { Component, Input, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { ConfirmacionComponent } from '../../../commons/confirmacion/confirmacion.component';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AmPmPipe } from '../../../pipes/ampm.pipe';
import { IFaseEvaluacionInasistenciaV2, IProgramaFaseEvaluacion, ISolicitudControlAsistenciaResumen,ISolicitudControlAsistenciaResumenV2, ITablaRecepcionAsistencia } from '../../solicitud-control-asistencia.model';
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

  public ListiTablaRecepcionAsistencia: ITablaRecepcionAsistencia[] =[];

  /**
   * Indica el id de la solicitud de evaluación.
   */
  /* public solicitud !: ISolicitudControlAsistenciaResumen; */
  public solicitud !: ISolicitudControlAsistenciaResumenV2;

  /**
   * Indica el actual programa de fase de evaluación.
   */
  public currentProgramaFaseEvaluacion !: ITablaRecepcionAsistencia
  public currentProgramaFaseEvaluacion2 !: IFaseEvaluacionInasistenciaV2

    /**
     * Referencia al componente de confirmación.
     */
    @ViewChild('confirmDialog')
    public confirmDialog!: ConfirmacionComponent;


  /**
   * Bandera para mostrar el modal.
   */
  public mostrarModal = false;

  public myFormulario !: FormGroup;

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
        /* this.recargarDatos(); */
        this.cargarInformacionTablasRecepcion();
      }
    });
  }


  @Input('solicitud')
  /* set setEvaluacion(solicitud: ISolicitudControlAsistenciaResumen) { */
  set setEvaluacion(solicitud: ISolicitudControlAsistenciaResumenV2) {
    this.solicitud = solicitud;
    /* this.recargarDatos(); */
    this.cargarInformacionTablasRecepcion();
  }

  /**
   * Funcion para que se recarguen las tablas 
   */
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
  /* public verInasistencia(programaFaseEvaluacion: IProgramaFaseEvaluacion) { */
  public verInasistencia(programaFaseEvaluacion: ITablaRecepcionAsistencia) {

    const messageConfirm = `Deseas ver la inasistencia de la prueba de evaluación ${programaFaseEvaluacion.dsFaseEvaluacion} del servidor público con RFC ${this.solicitud.rfcServidorPublico}?`;
          from(this.confirmDialog.confirm(messageConfirm)).subscribe(confirmado => {
            if (confirmado == true) {
              this.mostrarModal = true;
              this.solicitudControlAsistenciaService.getInasistenciaById(programaFaseEvaluacion.idFaseEvaluacion).subscribe(
                (result: IFaseEvaluacionInasistenciaV2) => {
                  this.currentProgramaFaseEvaluacion2 = result;
                  console.log("currentProgramaFaseEvaluacion2: " + JSON.stringify(this.currentProgramaFaseEvaluacion2));
                /*this.pagoForm.patchValue(result);
                this.pagoForm.disable(); */
                this.llenaFormulario(this.currentProgramaFaseEvaluacion2);
                });
              return of(null);
            } else {
              return of(null);
            }
          });
    };

  public llenaFormulario(valores: IFaseEvaluacionInasistenciaV2){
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
