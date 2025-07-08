import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormDatosCandidatoComponent } from "../../../../commons/generic-components/form-datos-candidato/form-datos-candidato.component";
import { EvaluacionResultadosService } from '../../../service/evaluacion-resultados.service';
import { IDatosEvaluacionResultados } from '../models/evaluacion-resultados.model';
import { NivelFechaHoraComponent } from "../../../../commons/generic-components/nivel-fecha-hora/nivel-fecha-hora.component";
import { TabsHorizontalesComponent } from "../../../../commons/generic-components/tabs-horizontales/tabs-horizontales.component";
import { TabsGenericoModel } from '../../../../commons/models/combo.model';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConfirmacionComponent } from '../../../../commons/confirmacion/confirmacion.component';
import { from, of } from 'rxjs';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';

@Component({
  selector: 'app-capturar-alertas-riesgo',
  imports: [FormDatosCandidatoComponent, NivelFechaHoraComponent, CommonModule, ReactiveFormsModule, ConfirmacionComponent],
  templateUrl: './capturar-alertas-riesgo.component.html',
  styleUrl: './capturar-alertas-riesgo.component.css'
})

export class CapturarAlertasRiesgoComponent implements OnInit{

  public activeTab = 'riesgo';
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;
  //
  private evaluacionResultadosService: EvaluacionResultadosService = inject(EvaluacionResultadosService);
  //
  public listaDeTabs: TabsGenericoModel[] = [];
  //
  public tabActivo!: TabsGenericoModel;
  // formGroup para recebir el los valores del texarea
  public textAreaForm!: FormGroup;

   // Referencia al componente de confirmación.
   @ViewChild('confirmDialog')
   public confirmDialog!: ConfirmacionComponent;

  constructor(private router: Router,
    private formBuilder: FormBuilder,
    public toastService: NotificacionService,
  ){}

  // funcion para simular el acordeon
  public mostrarOcultar(){
    const elemento = document.getElementById('formDatosCandidato') as HTMLElement;
     if (elemento.style.display === 'none') {
       elemento.style.display = 'block'; // O 'inline-block' según el elemento
     } else {
       elemento.style.display = 'none';
     }
  }

  public setActiveTab(tab: string){
    this.activeTab = tab; 
  }

  public setEtiquetasNav(){
    this.listaDeTabs = [
      {identificador:'riesgo', etiqueta:'Alertas de riesgo', activo: false},
      {identificador:'investigacion', etiqueta:'Investigacion', activo: false},
      {identificador:'antecedentes', etiqueta:'Antecedentes', activo: false}
    ];
  }

  public construirForm(){
    return this.textAreaForm = this.formBuilder.group(
      {
        textArea:['',[Validators.required,Validators.maxLength(2000)]]
      }
    );
  }

  public regresar() {
    this.router.navigate(['/evaluacion/resultados']);
  }

  public guardarInfo(){
    /* const menssaje */
    if (this.textAreaForm.get('textArea')?.valid) {
      const messageConfirm = `Está seguro de que desea cerrar hallazgos y asignarse la evaluación?`;
      from(this.confirmDialog.confirm(messageConfirm)).subscribe(confirmado => {
        if (confirmado == true) {
            console.log(this.textAreaForm.get('textArea')?.value);
        return of(null);  
      } else {
        return of(null);
      }
      });
    } else {
      console.log('no es valido');
    }
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$.subscribe(
      datos => {
        if (datos) {
          this.activeTab = 'riesgo'; 
          this.datosEvaluacionResultados = datos;
        }
      }
    );
    
    this.setEtiquetasNav();
    this.construirForm();
  }

}
