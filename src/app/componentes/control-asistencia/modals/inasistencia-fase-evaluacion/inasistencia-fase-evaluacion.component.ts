import { CommonModule } from '@angular/common';
import { Component, EventEmitter,Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators,ReactiveFormsModule } from '@angular/forms';
import { IFaseEvaluacionInasistencia, ITablaRecepcionAsistencia } from '../../solicitud-control-asistencia.model';
import { ComboModel } from '../../../commons/models/combo.model';

@Component({
  selector: 'modal-inasistencia-fase-evaluacion',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './inasistencia-fase-evaluacion.component.html',
  styleUrl: './inasistencia-fase-evaluacion.component.css'
})

export class InasistenciaFaseEvaluacionComponent implements OnInit {

  /** formulario para cuando se consulta la Inasistencia */
  @Input('myForm')
  public myForm!: FormGroup;

  /**
   * Indica el actual programa de fase de evaluación.
   */
  @Input('programaFaseEvaluacion')
  public programaFaseEvaluacion !: ITablaRecepcionAsistencia;

  public tipoInasistencia: ComboModel[]= [
    { value: 1 , label: 'JUSTIFICADA' },
    { value: 2 , label: 'INJUSTIFICADA' }
  ];

  public idTipoAsistencia: number = 0;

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
  public constructor(private fb: FormBuilder)  {
  }

  /**
   * Método para enviar la información capturada.
   */
  public enviarFormulario() {
    console.log("this.myForm." + JSON.stringify(this.myForm.value));
    const faseEvaluacionInasistencia: IFaseEvaluacionInasistencia = {
      idJustifcacionInasistencia: 0,
      idFaseEvaluacion: this.programaFaseEvaluacion.idFaseEvaluacion,
      dsJustificacion: this.myForm.get('dsJustificacion')?.value,
      idTipoInasistencia: this.idTipoAsistencia,
      dsTipoInasistencia: this.myForm.get('dsTipoInasistencia')?.value
    };
    this.enviarDatos.emit(faseEvaluacionInasistencia);
    this.cerrar.emit();
  }
  
  // Cambia el valor del idTipoAsistencia para poder guardarlo en base de datos
  onCambio() {
    const encontrado = this.tipoInasistencia.find(item => item.label === this.myForm.get('dsTipoInasistencia')?.value);
    if(encontrado?.value){
      this.idTipoAsistencia = encontrado.value;
    }
  }

  /**
   * Indica si el formulario es válido.
   * @returns true si el formulario es válido, false en caso contrario.
   */
  public valid() {    
      return this.myForm.valid;
  }

  
  ngOnInit() {
    this.myForm = this.fb.group({
      idJustifcacionInasistencia: [null],
      dsJustificacion: [{ value: '', disabled: this.readonly },[
        Validators.required,Validators.maxLength(500)
      ]],
      idFaseEvaluacion: [''],
      idTipoInasistencia: [''],
      dsTipoInasistencia: ['', Validators.required],
    });
  }

}
