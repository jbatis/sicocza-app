import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComboModel } from '../models/combo.model';
import { CancelacionSolicitudRequest } from '../models/cancelacion-solicitud.models';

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
  public enviarDatos = new EventEmitter<CancelacionSolicitudRequest>();

  /**
   * Constructor de la clase
   */
  public constructor() {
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
    const solicitudEvaluacion: CancelacionSolicitudRequest = {
      motivoCancelacion: this.motivoCancelacionSelected?.label ?? '',      
      detalleCancelacion: this.detalleCancelacion
    };
    this.enviarDatos.emit(solicitudEvaluacion);
    this.cerrar.emit();
  }

}
