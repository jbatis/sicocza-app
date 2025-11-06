import { CommonModule, formatDate } from '@angular/common';
import { Component, EventEmitter, Inject, Input, LOCALE_ID, OnInit, Output, ViewChild } from '@angular/core';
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
export class RecepcionRealizadasPendientesComponent implements OnInit {

  /** Indica el número de página actual para la paginación. */
  public page = 1;

  /** Indica el número de elementos por página para la paginación. */
  public pageSize = 100;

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
  // 
  public myFormulario !: FormGroup;
  //
  public readonly: boolean = false;
  //
  public currentFecha!:string;

  @Output() enviarDatos = new EventEmitter<any>();

  /**
   * Constructor de la clase.
   * @param solicitudControlAsistenciaService Servicio del control de asistencia.
   * @param toastService Servicio de notificaciones.
   */
  constructor(
    private fb: FormBuilder,
    private solicitudControlAsistenciaService: SolicitudControlAsistenciaService,
    private toastService: NotificacionService,
    @Inject(LOCALE_ID) private locale: string
    ) {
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

  // fecha para el filtrado de la tabla de las pendientes a realizar
  public obtenerFechaActual(){
    let today: Date = new Date();
    this.currentFecha = formatDate(today, 'dd-MM-yyyy', this.locale);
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
              this.mostrarModal = true;
              this.solicitudControlAsistenciaService.getInasistenciaById(programaFaseEvaluacion.idFaseEvaluacion).subscribe(
                (result: IFaseEvaluacionInasistencia) => {
                  this.currentProgramaFaseEvaluacion = result;
                  this.llenaFormulario(this.currentProgramaFaseEvaluacion);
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

  ngOnInit(): void {
    this.obtenerFechaActual();
  }

}
