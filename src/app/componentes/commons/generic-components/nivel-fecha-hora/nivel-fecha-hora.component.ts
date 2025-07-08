import { Component, OnInit } from '@angular/core';
import { NivelFechaHoraModel } from '../../models/combo.model';
import { FormBuilder, FormGroup , ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-nivel-fecha-hora',
  imports: [ReactiveFormsModule],
  templateUrl: './nivel-fecha-hora.component.html',
  styleUrl: './nivel-fecha-hora.component.css'
})
export class NivelFechaHoraComponent implements OnInit {

  // formGroup a llenar con la informacion
  public datosNivelFechaHora !: FormGroup;

  // variable con el modelo de los datos que puede recibir el formulario
  public mokup?: NivelFechaHoraModel;

  constructor(private formBuilder: FormBuilder){}

  // construir el formulario con valores iniciales
  private constructorFormNivelFechaHora(){
    return this.datosNivelFechaHora = this.formBuilder.group({
      idSolicitudEvaluacion:[null],
      idFaseEvaluacion:[null],
      dsNivel:[''],
      dsFechaEvaluacion:[''],
      dsHoraEvaluacion:['']
    });
  }

  // llenar el formulario con datos
  public getNivelFechaHora(){
    this.mokup = {
      idSolicitudEvaluacion: null,
      idFaseEvaluacion: null,
      dsNivel: 'NIVEL',
      dsFechaEvaluacion: '22-06-1989',
      dsHoraEvaluacion: '09:50'
    }
    this.datosNivelFechaHora.patchValue(this.mokup);
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.constructorFormNivelFechaHora();
    this.getNivelFechaHora();
  }
}
