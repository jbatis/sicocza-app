import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EvaluacionResultadosService } from '../../../service/evaluacion-resultados.service';
import { HallazgosAreasModel, IDatosEvaluacionResultados } from '../models/evaluacion-resultados.model';
import { TabsHorizontalesComponent } from "../../../../commons/generic-components/tabs-horizontales/tabs-horizontales.component";
import { TabsGenericoModel } from '../../../../commons/models/combo.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { ServicesCommonsService } from '../../../../commons/service/services-commons.service';
import { from, of } from 'rxjs';
import { ConfirmacionComponent } from '../../../../commons/confirmacion/confirmacion.component';
import { Router } from '@angular/router';
import { DatosCandidatoFormComponent } from '../genericos-component/datos-candidato-form/datos-candidato-form.component';
import { FechaHoraNivelComponent } from "../genericos-component/fecha-hora-nivel/fecha-hora-nivel.component";

@Component({
  selector: 'app-capturar-alertas-riesgo',
  imports: [DatosCandidatoFormComponent, CommonModule, ReactiveFormsModule, TabsHorizontalesComponent, ConfirmacionComponent, FechaHoraNivelComponent],
  templateUrl: './capturar-alertas-riesgo.component.html',
  styleUrl: './capturar-alertas-riesgo.component.css'
})

export class CapturarAlertasRiesgoComponent implements OnInit{
  //
  public listaDeTabsOrigen: TabsGenericoModel[] = [];
  //
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;
  //
  private evaluacionResultadosService: EvaluacionResultadosService = inject(EvaluacionResultadosService);
  //
  public tabActivo!: TabsGenericoModel[];
  // formGroup para recIbir el los valores del texarea
  public textAreaForm!: FormGroup;
  //
  public hallazgos: HallazgosAreasModel[] = [];
  // Referencia al componente de confirmación.
  @ViewChild('confirmDialog')
  public confirmDialog!: ConfirmacionComponent;

  /**
   * @param formBuilder 
   * @param router 
   * @param toastService 
   * @param commonService 
   */
  constructor(private formBuilder: FormBuilder,
    private router: Router,
    public toastService: NotificacionService,
    private commonService: ServicesCommonsService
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

  // se construyen los tabs vacios
  public setEtiquetasNav(){
    this.listaDeTabsOrigen = [
      {identificador:'riesgo', etiqueta:'Alertas de riesgo', activo: true},
      {identificador:'investigacion', etiqueta:'Investigación', activo: false},
      {identificador:'antecedentes', etiqueta:'Antecedentes', activo: false}
    ];
    // guardo los valores de los tabs para poder usarlos 
    this.commonService.setTabsValores(this.listaDeTabsOrigen);
  }

   // se llena el arrya de hallazgos
  public setHallazgos(){
    this.hallazgos = [
      { id: 1, dsFaseEvaluacion:'Psicotécnica', dsHallazgo: 'Detalle de hallazgos encontrados' },
      { id: 2, dsFaseEvaluacion:'Psicológica', dsHallazgo: 'Detalle de hallazgos encontrados' },
      { id: 3, dsFaseEvaluacion:'Socioeconómica', dsHallazgo: null },
      { id: 4, dsFaseEvaluacion:'Toxicológica', dsHallazgo: 'Detalle de hallazgos encontrados' },
    ]
  }

  // se inicializa el formGroup para las textAreas
  public construirForm(){
    return this.textAreaForm = this.formBuilder.group(
      {
        id:[null],
        dsFaseEvaluacion:[null],
        dsHallazgo:['',[Validators.required,Validators.maxLength(2000)]]
      }
    );
  }

  // boton regresar
  public regresar() {
    this.router.navigate(['/evaluacion/resultados']);
  }

  // boton guardar informacion
  public guardarInfo(){
    if (this.textAreaForm.get('dsHallazgo')?.valid) {
      const messageConfirm = `Está seguro de que desea cerrar hallazgos y asignarse la evaluación?`;
      from(this.confirmDialog.confirm(messageConfirm)).subscribe(confirmado => {
        if (confirmado == true) {
            console.log(this.textAreaForm.get('dsHallazgo')?.value);
        return of(null);  
      } else {
        return of(null);
      }
      });
    } else {
      this.toastService.show("Por favor carga la información requrida","error");
      console.log('no es valido');
    }
  }


  public loadData(){
    this.evaluacionResultadosService.notificaDatosEvaluacionResultados$.subscribe({
      next: datos => {
        if (datos) {
          this.datosEvaluacionResultados = datos;
        }
      }
    });

    this.commonService.getValoresTabs().subscribe({
      next: datos => {
        if(datos){
          this.tabActivo = datos;
          console.log("this.tabActivo: " + JSON.stringify(this.tabActivo));
        }
      }
    });
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.loadData();
    this.setHallazgos();
    this.construirForm();
    this.setEtiquetasNav();
  }
}
