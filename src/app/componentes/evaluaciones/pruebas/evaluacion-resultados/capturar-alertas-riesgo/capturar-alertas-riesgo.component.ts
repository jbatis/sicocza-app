import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EvaluacionResultadosService } from '../../../service/evaluacion-resultados.service';
import { HallazgosAreasModel, IDatosEvaluacionResultados } from '../models/evaluacion-resultados.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { combineLatest, delay, EMPTY, from, of, Subject, switchMap, takeUntil } from 'rxjs';
import { ConfirmacionComponent } from '../../../../commons/confirmacion/confirmacion.component';
import { Router } from '@angular/router';
import { DatosCandidatoFormComponent } from '../genericos-component/datos-candidato-form/datos-candidato-form.component';
import { FechaHoraNivelComponent } from "../genericos-component/fecha-hora-nivel/fecha-hora-nivel.component";
import { AlertaRiesgoPruebaService } from '../../../../investigacion/service/alerta-riesgo-prueba.service';
import { AlertaRiesgoPruebaRecord, FaseEvaluacionDetalleRecord, IAlertaRiesgoPrueba } from '../../../../commons/models/alerta-riesgo.model';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { DetalleCapturaInvestigacionComponent } from '../../../../investigacion/detalle-captura-investigacion/detalle-captura-investigacion.component';

@Component({
  selector: 'app-capturar-alertas-riesgo',
  imports: [
    DatosCandidatoFormComponent, 
    CommonModule, 
    ReactiveFormsModule, 
    ConfirmacionComponent, 
    FechaHoraNivelComponent, 
    NotificacionComponent,
    DetalleCapturaInvestigacionComponent
  ],
  templateUrl: './capturar-alertas-riesgo.component.html',
  styleUrl: './capturar-alertas-riesgo.component.css'
})

export class CapturarAlertasRiesgoComponent implements OnInit, OnDestroy {

  // Subject para manejar la destrucción del componente
  // Esto es útil para evitar fugas de memoria al desuscribirse de observables
  // y limpiar recursos cuando el componente se destruye.
  // Se usa para manejar la suscripción a los observables de forma segura.
  // Se puede usar en combinación con takeUntil para completar las suscripciones.
  private destroy$ = new Subject<void>();
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;
  public faseEvaluacionDetalle: FaseEvaluacionDetalleRecord | null = null;
  
  // formGroup para recIbir el los valores del texarea
  public textAreaForm!: FormGroup;
  //
  public hallazgos: HallazgosAreasModel[] = [];
  // Referencia al componente de confirmación.
  @ViewChild('confirmDialog')
  public confirmDialog!: ConfirmacionComponent;

  public activeTab: string = 'riesgo';
  public tabs = [
    {
      id: 'riesgo',
      label: 'Alerta de riesgo',
      icon: 'bi-exclamation-triangle-fill'
    },
    {
      id: 'investigacion',
      label: 'Investigación',
      icon: 'bi-pencil-square'
    },
    {
      id: 'antecedentes',
      label: 'Antecedentes',
      icon: 'bi-search'
    }
  ];

  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  public isConfiguradaAlerta: boolean = false;

  /**
   * @param formBuilder 
   * @param router 
   * @param toastService 
   * @param commonService 
   */
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private alertaRiesgoPruebaService: AlertaRiesgoPruebaService,
    private evaluacionResultadosService: EvaluacionResultadosService,
    public toastService: NotificacionService) {}

  ngOnInit(): void {
    this.doInitApp();
    this.construirForm();
  }

  // funcion para simular el acordeon
  public mostrarOcultar(){
    const elemento = document.getElementById('formDatosCandidato') as HTMLElement;
     if (elemento.style.display === 'none') {
       elemento.style.display = 'block'; // O 'inline-block' según el elemento
     } else {
       elemento.style.display = 'none';
     }
  }

  // se inicializa el formGroup para las textAreas
  public construirForm(){
    return this.textAreaForm = this.formBuilder.group(
      {
        id: [null],
        dsFaseEvaluacion: [null],
        dsHallazgo: ['', [
          Validators.required,
          Validators.maxLength(4000),
          Validators.minLength(10) // Mínimo 10 caracteres
        ]]
      }
    );
  }

  // boton regresar
  public regresar() {
    this.router.navigate(['/evaluacion/resultados']);
  }

  // boton guardar informacion
  public guardarInfo(): void {
    // Validar que el formulario sea válido
    if (!this.textAreaForm.valid) {
      this.marcarCamposInvalidos();
      this.toastService.show("Por favor complete la información requerida", "error");
      return;
    }

    const messageConfirm = `¿Está seguro de que desea cerrar hallazgos y asignarse la evaluación?`;
    from(this.confirmDialog.confirm(messageConfirm))
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (confirmado) => {
          if (confirmado === true) {
            this.procesarGuardado();
          }
          // Si no confirma, no hacer nada
        },
        error: (err) => {
          console.error('Error en confirmación:', err);
          this.toastService.show('Error al procesar la confirmación', 'error');
        }
      });
  }

  private marcarCamposInvalidos(): void {
    Object.keys(this.textAreaForm.controls).forEach(key => {
      const control = this.textAreaForm.get(key);
      if (control && control.invalid) {
        control.markAsTouched();
        control.markAsDirty();
      }
    });
  }

  private procesarGuardado(): void {
    const hallazgoData: IAlertaRiesgoPrueba = {
      idAlertaRiesgoPrueba: this.textAreaForm.get('id')?.value || null,
      dsAlertaRiesgo: this.textAreaForm.get('dsHallazgo')?.value
    };    
    console.debug('Datos a guardar:', hallazgoData);
    this.alertaRiesgoPruebaService.guardarAlerta(hallazgoData).subscribe({
      next: (response) => {
        this.toastService.show('Alerta de riesgo guardada correctamente', 'success');
        // Recargar las alertas para reflejar los cambios
        of(null).pipe(delay(1000)).subscribe(() => {
          this.regresar();
        });
      }, error: (err) => {
        console.error('Error al guardar alerta:', err);
        this.toastService.show('Error al guardar alerta de riesgo', 'error');
      }
    });
  }

  // permite cargar los datos iniciales del componente
  // y subscribirse a los cambios de datos de evaluación y detalle de evaluación.
  private doInitApp(): void {
    this.isConfiguradaAlerta = false;
    // Combinar los primeros dos observables
    combineLatest([
      this.evaluacionResultadosService.notificaDatosEvaluacionResultados$,
      this.alertaRiesgoPruebaService.evaluacionDetalleSubscriber$
    ]).pipe(
      switchMap(([datos, detalle]) => {
        // Procesar datos de evaluación
        this.procesarDatosEvaluacion(datos);
        this.procesarDetalleEvaluacion(detalle);
        // Si hay detalle, cargar alertas; si no, retornar observable vacío
        return detalle?.idSolicitudEvaluacion 
          ? this.alertaRiesgoPruebaService.getAllByIdSolicitudEvaluacion(detalle.idSolicitudEvaluacion)
          : EMPTY;
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (alertas) => this.procesarAlertas(alertas),
      error: (err) => this.handleError('datos generales', err)
    });
  }

  private procesarDatosEvaluacion(datos: IDatosEvaluacionResultados | null): void {
    if (datos) {
      this.datosEvaluacionResultados = datos;
      if (this.datosEvaluacionResultados) {
        this.datosEvaluacionResultados.prueba = this.datosEvaluacionResultados.prueba?.toUpperCase() || '';
      }
    }
  }

  private procesarDetalleEvaluacion(detalle: FaseEvaluacionDetalleRecord | null): void {
    if (detalle) {
      this.faseEvaluacionDetalle = detalle;
    }
  }

  private procesarAlertas(alertas: any[]): void {
    this.hallazgos = []; // Limpiar hallazgos antes de cargar nuevos
    if (alertas && alertas.length > 0) {
      this.hallazgos = alertas.map(alerta => ({
        id: alerta.idAlertaRiesgoPrueba,
        dsFaseEvaluacion: alerta.faseEvaluacion || '',
        dsHallazgo: alerta.dsAlertaRiesgo || '',
        isConfigurado: alerta.isConfigurado || false
      }));
      // Permite identificar la alerta actual en el formulario, con la finalidad de editarla si es necesario.
      const hallazgoActual = this.hallazgos.find(h => h.dsFaseEvaluacion === this.datosEvaluacionResultados?.prueba);
      if (hallazgoActual) {
        this.textAreaForm.patchValue({
          id: hallazgoActual.id,
          dsHallazgo: hallazgoActual.dsHallazgo || ''
        });
        this.isConfiguradaAlerta = hallazgoActual.isConfigurado || false;
      }
    } else {
      this.toastService.show('No se encontraron alertas de riesgo.', 'warning');
    }
  }

  private handleError(tipo: string, error: any): void {
    console.error(`Error al cargar ${tipo}:`, error);
    this.toastService.show(`Error al cargar ${tipo}`, 'error');
    this.hallazgos = [];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
