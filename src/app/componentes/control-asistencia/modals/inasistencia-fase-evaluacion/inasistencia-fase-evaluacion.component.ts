import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IFaseEvaluacionInasistencia, IFaseEvaluacionInasistenciaV2, IProgramaFaseEvaluacion, ITablaRecepcionAsistencia } from '../../solicitud-control-asistencia.model';
import { TiposInasistencia } from '../../../commons/enums/estatus.asistencia.fases.enums';
import { ComboModel } from '../../../commons/models/combo.model';

@Component({
  selector: 'modal-inasistencia-fase-evaluacion',
  imports: [CommonModule, FormsModule],
  templateUrl: './inasistencia-fase-evaluacion.component.html',
  styleUrl: './inasistencia-fase-evaluacion.component.css'
})

export class InasistenciaFaseEvaluacionComponent implements OnInit {

  /**
   * Indica el actual programa de fase de evaluación.
   */
/*   @Input('programaFaseEvaluacion')
  public programaFaseEvaluacion !: IProgramaFaseEvaluacion; */
  @Input('programaFaseEvaluacion')
  public programaFaseEvaluacion !: ITablaRecepcionAsistencia;

  public inasistencia !: IFaseEvaluacionInasistenciaV2;

  public tipoInasistencia: ComboModel[]= [
    { value: 1 , label: 'JUSTIFICADA' },
    { value: 2 , label: 'INJUSTIFICADA' }
  ];
  public detalleInasistencia:  string = '';
  public idTipoAsistencia: number = 0;
  public dsTipoAsistencia: string = '';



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
  /* public enviarDatos = new EventEmitter<IFaseEvaluacionInasistencia>(); */
  public enviarDatos = new EventEmitter<IFaseEvaluacionInasistenciaV2>();

  /**
   * Constructor de la clase.
   */
  public constructor()  {
  }

  /**
   * Método para enviar la información capturada.
   */
  public enviarFormulario() {
    const faseEvaluacionInasistencia: IFaseEvaluacionInasistenciaV2 = {
      idJustifcacionInasistencia: 0,
      idFaseEvaluacion: this.programaFaseEvaluacion.idFaseEvaluacion,
      dsJustificacion: this.detalleInasistencia,
      idTipoInasistencia: this.idTipoAsistencia,
      dsTipoInasistencia: this.dsTipoAsistencia
    };
    this.inasistencia = faseEvaluacionInasistencia;
    this.enviarDatos.emit(faseEvaluacionInasistencia);
    this.cerrar.emit();
  }

  /**
   * Indica si el formulario es válido.
   * @returns true si el formulario es válido, false en caso contrario.
   */
  public valid() {    
    return this.inasistencia
        && this.inasistencia.idTipoInasistencia
        /* && this.programaFaseEvaluacion.dsTipoInasistencia.trim() !== '' */
        && this.inasistencia.dsTipoInasistencia
        && this.inasistencia.dsJustificacion
        && this.inasistencia.dsJustificacion.trim() !== '';
  }

  /**
   * Cambia el valor del idTipoAsistencia para poder guardarlo en base de datos
   */
  onCambio() {
    const encontrado = this.tipoInasistencia.find(item => item.label === this.dsTipoAsistencia);
    if(encontrado?.value){
      this.idTipoAsistencia = encontrado.value;
    }
  }
  

  ngOnInit() {
    console.log("programaFaseEvaluacion: " + JSON.stringify(this.programaFaseEvaluacion));
    console.log("this.inasistencia: " + JSON.stringify(this.inasistencia));
  }

}
