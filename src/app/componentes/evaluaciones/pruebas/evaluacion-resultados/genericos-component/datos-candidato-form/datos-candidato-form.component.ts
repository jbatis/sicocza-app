import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DatosCandidatoModel } from '../../models/evaluacion-resultados.model';

@Component({
  selector: 'app-datos-candidato-form',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './datos-candidato-form.component.html',
  styleUrl: './datos-candidato-form.component.css'
})
export class DatosCandidatoFormComponent {

  // formGroup a llenar con la informacion
    public datosCandidatoFromGroup !: FormGroup;
  
    // variable con el modelo de los datos que puede recibir el formulario
    public mockup?: DatosCandidatoModel ;
  
    constructor(
      private formBuilder: FormBuilder
    ){}
  
    // inicializar el formularion con valores iniciales
    private constructorFormCandidato(){
      return this.datosCandidatoFromGroup = this.formBuilder.group({
        idSolicitudEvaluacion: [null],
        apPaterno: [''],
        apMaterno: [''],
        nombreServidorPublico: [''],
        rfcServidorPublico: [''],
        curpServidorPublico: [''],
        edadServidorPublico: [''],
        dsEstadoCivil: [''],
        dsInstitucionSolicitante: [''],
        dsPuesto: [''],
        dsMotivoEvaluacion: [''],
        dsObjetoEvaluacion: [''],
        dsNivel: [''],
        fechaEvaluacion: [''],
        horaEvaluacion: [''],
        dsUnidadAdministrativa: [''],
        dsUnidadResponsable: [''],
        idEstatusProceso: [null],
        dsEstatus: [''],
        idObjetoEvaluacion: [null],
        idMotivoEvalaucion: [null],
        dsGenero: [''],
        dsEscolaridad: [''],
        dsLocalidad: [''],
        idPuesto: [null],
        idNivel: [null],
        idInstitucionSolicitante: [null],
        idUnidadResposable: [null],
        idUnidadAdministrativa: [null],
        isValidado: [false],
      });
    }
  
    // se cargan los datos al formGroup
    public getDatosCandidato(){
      this.mockup = {
        idSolicitudEvaluacion: null,
        apPaterno:'APELLIDO PATERNO',
        apMaterno: 'APELLIDO MATERNO',
        nombreServidorPublico: 'NOMBRE(S)',
        rfcServidorPublico: 'ASDF840312JLK',
        curpServidorPublico: 'EULD840312MDFLRD02',
        edadServidorPublico: 40,
        dsEstadoCivil: 'DIVORCIADA',
        dsInstitucionSolicitante: 'INSTITUCION SOLICITANTE',
        dsPuesto: 'PUESTO',
        dsMotivoEvaluacion: 'MOTIVO EVALUACION',
        dsObjetoEvaluacion: 'OBJETO EVALUACION',
        dsNivel: 'NIVEL',
        fechaEvaluacion: '25/03/2025',
        horaEvaluacion: '18:23',
        dsUnidadAdministrativa: 'UNIDAD ADMINISTRATIVA',
        dsUnidadResponsable: 'UNIDAD RESPONSABLE',
        idEstatusProceso: 2,
        dsEstatus: 'PROGRAMADA',
        idObjetoEvaluacion: 1,
        idMotivoEvalaucion: 1,
        dsGenero: 'FEMENINO',
        dsEscolaridad: 'MAESTRIA',
        dsLocalidad: '',
        idPuesto: null,
        idNivel: null,
        idInstitucionSolicitante: null,
        idUnidadResposable: null,
        idUnidadAdministrativa: null,
        isValidado: null
      };
  
      this.datosCandidatoFromGroup.patchValue(this.mockup);
    }
  
    ngOnInit(): void {
      //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
      //Add 'implements OnInit' to the class.
      this.constructorFormCandidato();
      this.getDatosCandidato();
    }
}
