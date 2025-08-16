import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { combineLatest, EMPTY, Subject, switchMap, takeUntil } from 'rxjs';
import { CedulaData, IDatosEvaluacionResultados } from '../../models/evaluacion-resultados.model';
import { DatosCandidatoFormComponent } from '../../genericos-component/datos-candidato-form/datos-candidato-form.component';
import { EvaluacionResultadosService } from '../../../../service/evaluacion-resultados.service';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';
import { FechaHoraNivelComponent } from '../../genericos-component/fecha-hora-nivel/fecha-hora-nivel.component';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { ConfirmacionComponent } from '../../../../../commons/confirmacion/confirmacion.component';
import { EstatusEvaluacionComponent } from '../estatus-evaluacion/estatus-evaluacion.component';
import { DesarrolloCapturaCedulaComponent } from '../desarrollo-captura-cedula/desarrollo-captura-cedula.component';
import { CapturaCedulaService } from '../../services/captura-cedula.service';
import { BtnsCapturaCedulaComponent } from '../btns-captura-cedula/btns-captura-cedula.component';
import { DetalleCapturaInvestigacionComponent } from '../../../../../investigacion/detalle-captura-investigacion/detalle-captura-investigacion.component';

@Component({
  selector: 'app-captura-cedula',
  imports: [
    CommonModule,
    DatosCandidatoFormComponent,
    FechaHoraNivelComponent,
    NotificacionComponent,
    ConfirmacionComponent,
    EstatusEvaluacionComponent,
    DesarrolloCapturaCedulaComponent,
    BtnsCapturaCedulaComponent,
    DetalleCapturaInvestigacionComponent
  ],
  templateUrl: './captura-cedula.component.html',
  styleUrl: './captura-cedula.component.css'
})
export class CapturaCedulaComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();
  public cedulaData: CedulaData | null = null;
  public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;

  public activeTab: string = 'captura';
  public tabs = [
    {
      id: 'captura',
      label: 'Captura de Cédula',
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

  public constructor(
    private router: Router,
    private capturaCedulaService: CapturaCedulaService,
    private evaluacionResultadosService: EvaluacionResultadosService,
    public toastService: NotificacionService) {}

  ngOnInit(): void {
    this.doInitApp();
  }

  // permite cargar los datos iniciales del componente
  // y subscribirse a los cambios de datos de evaluación y detalle de evaluación.
  private doInitApp(): void {
    // Combinar los primeros dos observables
    combineLatest([
      this.evaluacionResultadosService.notificaDatosEvaluacionResultados$,
      this.capturaCedulaService.cedulaData$
    ]).pipe(
      switchMap(([datos, detalle]) => {
        // Procesar datos de evaluación
        this.procesarDatosEvaluacion(datos);
        this.procesarDetalleEvaluacion(detalle);
        // Si hay detalle, cargar alertas; si no, retornar observable vacío
        return  EMPTY;
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (alertas) => console.log('Alertas procesadas:', alertas),
      error: (err) => this.handleError('datos generales', err)
    });
  }

  private procesarDatosEvaluacion(datos: IDatosEvaluacionResultados | null): void {
    if (datos) {
      this.datosEvaluacionResultados = datos;
      if (this.datosEvaluacionResultados) {
        this.datosEvaluacionResultados.aliasPrueba = this.datosEvaluacionResultados.aliasPrueba?.toUpperCase() || '';
      }
    }
  }

  private procesarDetalleEvaluacion(detalle: CedulaData | null): void {
    if (detalle) {
      this.cedulaData = detalle;
    }
  }

  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  private handleError(tipo: string, error: any): void {
    console.error(`Error al cargar ${tipo}:`, error);
    this.toastService.show(`Error al cargar ${tipo}`, 'error');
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Navega de regreso a la lista de evaluaciones
  public onRegresa() {
    this.router.navigate(['/evaluacion/resultados']);
  }

}
