import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NivelFechaHoraModel } from '../../models/evaluacion-resultados.model';

@Component({
  selector: 'app-fecha-hora-nivel',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './fecha-hora-nivel.component.html',
  styleUrl: './fecha-hora-nivel.component.css'
})
export class FechaHoraNivelComponent {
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
      dsFechaEvaluacion: '22-06-2025',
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
