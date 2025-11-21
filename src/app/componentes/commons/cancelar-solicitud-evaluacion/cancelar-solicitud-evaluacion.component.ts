import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComboModel } from '../models/combo.model';
import { ISolicitudEvaluacionCancelacion } from '../../control-asistencia/solicitud-control-asistencia.model';

@Component({
  selector: 'modal-cancelar-solicitud-evaluacion',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './cancelar-solicitud-evaluacion.component.html',
  styleUrl: './cancelar-solicitud-evaluacion.component.css'
})
export class CancelarSolicitudEvaluacionComponent {

  /**
   * Lista de motivos de cancelacion.
   */
  public lstMotivosCancelacion: ComboModel[] = [];

  /**
   * Motivo de cancelación seleccionado.
   */
  public motivoCancelacionSelected: ComboModel | null = null;

  /**
   * Indica el detalle de la cancelacion.
   */
  public detalleCancelacion: string = '';

  /**
   * Emitter para cerrar el modal.
   */
  @Output()
  public cerrar = new EventEmitter<void>();

  /**
   * Emitter para enviar los datos.
   */
  @Output()
  public enviarDatos = new EventEmitter<ISolicitudEvaluacionCancelacion>();

  /**
   * Constructor de la clase
   */
  public constructor() {
      /* this.solicitudControlAsistenciaService.getMotivosCancelacion().subscribe({
        next: (value) => {
          this.lstMotivosCancelacion = value;
        },
        error: (e: any) => {
          this.toastService.show("Error al cargar los motivos de cancelación", 'error');
        }
      }); */
      this.lstMotivosCancelacion = [
        { value: 1, label: 'Candidato no se presenta' },
        { value: 2, label: 'Error en la programación' },
        { value: 3, label: 'Otro' }
      ];
  }

  /**
   * Método para enviar la información capturada.
   */
  public enviarFormulario() {
    const solicitudEvaluacion: ISolicitudEvaluacionCancelacion = {
      motivoCancelacion: this.motivoCancelacionSelected,
      detalleCancelacion: this.detalleCancelacion
    };
    this.enviarDatos.emit(solicitudEvaluacion);
    this.cerrar.emit();
  }

}
