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
import { ISolicitudEvaluacionCancelacion,ITrValidarCandidato } from '../solicitud-control-asistencia.model';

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

  /* public iTrValidarCandidato!: ITrValidarCandidato; */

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
          idSolicitudEvaluacion: [null],
          idEstatusProceso: [null],
          dsEstatus: [null],
          idObjetoEvaluacion: [null],
          dsObjetoEvaluacion: [null],
          idMotivoEvalaucion: [null],
          dsMotivoEvaluacion: [null],
          rfcServidorPublico: [null],
          curpServidorPublico: [null],
          nombreServidorPublico: [null],
          apPaterno: [null],
          apMaterno: [null],
          edadServidorPublico: [null],
          dsEstadoCivil: [null],
          dsGenero: [null],
          dsEscolaridad: [null],
          dsLocalidad: [null],
          idPuesto: [null],
          dsPuesto: [null],
          idNivel: [null],
          dsNivel: [null],
          idInstitucionSolicitante: [null],
          dsInstitucionSolicitante: [null],
          idUnidadResposable: [null],
          dsUnidadResponsable: [null],
          idUnidadAdministrativa: [null],
          dsUnidadAdministrativa: [null],
          isValidado: [null]
        });

        this.solicitudControlAsistenciaService.getDatosSolicitudById(idSolicitudEvaluacion).subscribe((result) => {
          this.solicitud = result;
          this.pagoForm.patchValue(result);
          this.pagoForm.disable();
        });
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

    /* this.iTrValidarCandidato.idValidarCandidato = 0;
    this.iTrValidarCandidato.idSolicitudEvaluacion = this.solicitud.idSolicitudEvaluacion;
    this.iTrValidarCandidato.tipoDocumento = this.selectedFile.type;
    this.iTrValidarCandidato.sizeDocumento = this.selectedFile.size;
    this.iTrValidarCandidato.nombreImagen = this.selectedFile.name;
    this.iTrValidarCandidato.documento = this.selectedFile; */

    let iTrValidarCandidato: ITrValidarCandidato = {
      idValidarCandidato: null,
      idSolicitudEvaluacion: this.solicitud.idSolicitudEvaluacion,
      tipoDocumento: this.selectedFile.type,
      sizeDocumento: this.selectedFile.size,
      nombreImagen: this.selectedFile.name,
      documento: ""
    };


    const msgValidacionRFC = `Está seguro de validar la información del servidor público convocado a evaluar con RFC ${this.solicitud.rfcServidorPublico}?`;
    from(this.confirmDialog.confirm(msgValidacionRFC)).subscribe(confirmado => {
      if (confirmado == true) {
        /* this.solicitudControlAsistenciaService.postValidarCandidato(this.solicitud.id, formData).subscribe({ */
        this.solicitudControlAsistenciaService.postValidarCandidatoV2(iTrValidarCandidato).subscribe({
          next: (result) => {
            setTimeout(() => {
              const message = `Se ha validado la información del servidor público convocado a evaluar con ${this.solicitud.rfcServidorPublico}`;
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
        // console.log(this.previewUrl);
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
