import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IFaseEvaluacionInasistencia, IProgramaFaseEvaluacion } from '../../solicitud-control-asistencia.model';

@Component({
  selector: 'modal-inasistencia-fase-evaluacion',
  imports: [CommonModule, FormsModule],
  templateUrl: './inasistencia-fase-evaluacion.component.html',
  styleUrl: './inasistencia-fase-evaluacion.component.css'
})
export class InasistenciaFaseEvaluacionComponent {

  /**
   * Indica el actual programa de fase de evaluación.
   */
  @Input('programaFaseEvaluacion')
  public programaFaseEvaluacion !: IProgramaFaseEvaluacion;

  /**
   * Indica el actual programa de fase de evaluación.
   */
  @Input('readonly')
  public readonly: boolean = false;

  /**
   * Emitter para cerrar el modal.
   */
  @Output()
  public cerrar = new EventEmitter<void>();

  /**
   * Emitter para enviar los datos.
   */
  @Output()
  public enviarDatos = new EventEmitter<IFaseEvaluacionInasistencia>();

  /**
   * Constructor de la clase.
   */
  public constructor() {
  }

  /**
   * Método para enviar la información capturada.
   */
  public enviarFormulario() {
    const faseEvaluacionInasistencia: IFaseEvaluacionInasistencia = {
      tipoInasistencia: this.programaFaseEvaluacion.tipoInasistencia,
      detalleInasistencia: this.programaFaseEvaluacion.detalleInasistencia,
    };
    this.enviarDatos.emit(faseEvaluacionInasistencia);
    this.cerrar.emit();
  }

  /**
   * Indica si el formulario es válido.
   * @returns true si el formulario es válido, false en caso contrario.
   */
  public valid() {
    return this.programaFaseEvaluacion
        && this.programaFaseEvaluacion.tipoInasistencia
        && this.programaFaseEvaluacion.tipoInasistencia.trim() !== ''
        && this.programaFaseEvaluacion.detalleInasistencia
        && this.programaFaseEvaluacion.detalleInasistencia.trim() !== '';
  }

}
