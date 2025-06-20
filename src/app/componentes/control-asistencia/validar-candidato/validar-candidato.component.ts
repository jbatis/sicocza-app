import { SolicitudEvaluacionServiceService } from './../../solicitudEvaluacion/service/solicitud-evaluacion.service';
import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { SolicitudControlAsistenciaService } from '../service/solicitud-control-asistencia.service';
import { Router } from '@angular/router';
import { from, Observable, of, switchMap } from 'rxjs';
import { ConfirmacionComponent } from '../../commons/confirmacion/confirmacion.component';
import { CancelarSolicitudEvaluacionComponent } from '../modals/cancelar-solicitud-evaluacion/cancelar-solicitud-evaluacion.component';
import { ISolicitudEvaluacionCancelacion } from '../solicitud-control-asistencia.model';

@Component({
  selector: 'app-validar-candidato',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ConfirmacionComponent, CancelarSolicitudEvaluacionComponent],
  templateUrl: './validar-candidato.component.html',
  styleUrl: './validar-candidato.component.css'
})
export class ValidarCandidatoComponent {

  @ViewChild('confirmDialog')
  public confirmDialog!: ConfirmacionComponent;

  /**
   * URL de la imagen previa.
   */
  public previewUrl: string | ArrayBuffer | null = null;

  /**
   * Archivo seleccionado.
   */
  public selectedFile: File | null = null;

  /**
   * Solicitud de evaluación.
   */
  public solicitud!: any;

  /**
   * Formulario del pago.
   */
  public pagoForm !: FormGroup;

  /**
   * Bandera para mostrar el modal.
   */
  public mostrarModal = false;

  /**
   * Constructor de la clase ControlAsistenciaComponent.
   * @param router Servicio de ruteo.
   * @param solicitudControlAsistenciaService Servicio del control de asistencia.
   * @param toastService Servicio de notificaciones.
   */
  constructor(private router: Router,
    private solicitudEvaluacionService: SolicitudEvaluacionServiceService,
    private solicitudControlAsistenciaService: SolicitudControlAsistenciaService,
    private fb: FormBuilder,
    private toastService: NotificacionService) {
      const state = this.router.getCurrentNavigation()?.extras.state;

      if (!state) {
        this.router.navigate(['/control-asistencia']);
        return;
      }

      const idSolicitudEvaluacion = state['idSolicitudEvaluacion'];
      if (idSolicitudEvaluacion) {
        this.pagoForm = this.fb.group({
          id: [null],
          rfc: [null],
          idSolicitud: [null],
          estatus: [null],
          idProcessInstance: [null],
          fechaSolicitud: [null],
          numeroDocumento: [null],
          curp: [null],
          apellidoPaterno: [null],
          apellidoMaterno: [null],
          nombres: [null],
          edad: [null],
          funciones: [null],
          idSolicitante: [null],
          solicitante: [null],
          idInstitucion: [null],
          institucion: [null],
          idViaSolicitud: [null],
          viaSolicitud: [null],
          idEstadoCivil: [null],
          estadoCivil: [null],
          idGenero: [null],
          genero: [null],
          idEscolaridad: [null],
          escolaridad: [null],
          idEntidadFederativa: [null],
          entidadFederativa: [null],
          idMotivoEvaluacion: [null],
          motivoEvaluacion: [null],
          idUnidadResponsable: [null],
          unidadResponsable: [null],
          idUnidadAdministrativa: [null],
          unidadAdministrativa: [null],
          idPuesto: [null],
          puesto: [null],
          idNivel: [null],
          nivel: [null],
        });

        /* this.solicitudEvaluacionService.getSolicitudById(idSolicitudEvaluacion).subscribe((result) => {
          this.solicitud = result;
          this.pagoForm.patchValue(result);
        }); */
      } else {
        this.router.navigate(['/control-asistencia']);
      }

  }

  /**
   * Maneja el evento de regreso al controla de asistencia.
   */
  public regresar() {
    this.router.navigate(['/control-asistencia']);
  }

  /**
   * Maneja el evento de cancelar la solicitud de evaluación.
   */
  public cancelar() {
    this.mostrarModal = true;
  }

  /**
   * Maneja el evento de validar al candidato de la solicitud de evaluación.
   */
  public validar() {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('fileName', this.selectedFile.name);
    formData.append('fileSize', this.selectedFile.size.toString());

    const msgValidacionRFC = `Está seguro de validar la información del servidor público convocado a evaluar con RFC ${this.solicitud.rfc}?`;
    from(this.confirmDialog.confirm(msgValidacionRFC)).subscribe(confirmado => {
      if (confirmado == true) {
        this.solicitudControlAsistenciaService.postValidarCandidato(this.solicitud.id, formData).subscribe({
          next: (result) => {
            setTimeout(() => {
              const message = `Se ha validado la información del servidor público convocado a evaluar con ${this.solicitud.rfc}`;
              this.toastService.show(message, 'success');
              this.router.navigate(['/control-asistencia']);
            }, 200);
          },
          error: (e: any) => {
            if (e.error && e.error.message) {
              this.toastService.show(e.error.message, 'error');
            } else {
              this.toastService.show("Error al validar al candidato", 'error');
            }
          }
        });
        return of(null);
      } else {
        return of(null);
      }
    });
  }

  /**
   * Genera el previo de la imagen seleccionada.
   * @param event Evento de cambio de archivo.
   */
  public generarPrevio(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];

      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewUrl = reader.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  /**
   * Cierra el modal de cancelación.
   */
  public cerrarModal() {
    this.mostrarModal = false;
  }

  /**
   * Maneja el evento de cancelar la solicitud de evaluación.
   * @param solicitudEvaluacion Solicitud de evaluación a cancelar.
   */
  public recibirDatos(solicitudEvaluacion: ISolicitudEvaluacionCancelacion) {
    /* this.solicitudEvaluacionService.postCancelarSolicitudEvaluacion(
      this.solicitud.id, solicitudEvaluacion).subscribe({
      next: (result) => {
        setTimeout(() => {
          const message = `Se ha cancelado la solicitud e evaluación del servidor público con RFC ${this.solicitud.rfc}`;
          this.toastService.show(message, 'success');
          this.router.navigate(['/control-asistencia']);
        }, 200);
      },
      error: (e: any) => {
        if (e.error && e.error.message) {
          this.toastService.show(e.error.message, 'error');
        } else {
          this.toastService.show("Error al asignar el evaluador", 'error');
        }
      }
    }); */
  }

}
