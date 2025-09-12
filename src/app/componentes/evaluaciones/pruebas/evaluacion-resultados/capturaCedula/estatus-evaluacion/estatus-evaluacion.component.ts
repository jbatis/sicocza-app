import { Component, OnDestroy, OnInit } from '@angular/core';
import { CapturaCedulaService } from '../../services/captura-cedula.service';
import { catchError, distinctUntilChanged, EMPTY, filter, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { CedulaData, TipoCedulaProcesar } from '../../models/evaluacion-resultados.model';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { FaseEvaluacionEnum } from '../../../../../commons/enums/fase-evaluacion.enum';
import { FlujoVisual, ResultadoEvaluacionDTO } from '../../models/flujos-captura-cedula.model';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-estatus-evaluacion',
  imports: [
    CommonModule,
    NotificacionComponent
  ],
  templateUrl: './estatus-evaluacion.component.html',
  styleUrl: './estatus-evaluacion.component.css'
})
export class EstatusEvaluacionComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();
  public resultadoEvaluacion: ResultadoEvaluacionDTO | null = null;
  public cedulaData: CedulaData | null = null;
  public flujosVisuales: FlujoVisual[] = [];

  public constructor(
    private capturaCedulaService: CapturaCedulaService, 
    public toastService: NotificacionService) {}

  ngOnInit(): void {
    this.doInitApp();
  }

  private doInitApp(): void {
    this.capturaCedulaService.cedulaData$
      .pipe(
        takeUntil(this.destroy$),
        // Ignora emisiones nulas/indefinidas
        filter((d): d is { idSolicitudEvaluacion: number; faseEvaluacion: FaseEvaluacionEnum, idCapturaCedula: number, tipoCedulaProcesar: TipoCedulaProcesar } => !!d),
        // Evita repetir la llamada si no cambian estos campos
        distinctUntilChanged(
          (a, b) =>
            a.idSolicitudEvaluacion === b.idSolicitudEvaluacion &&
            a.faseEvaluacion === b.faseEvaluacion
        ),
        // Guarda localmente la cédula antes de consultar el resultado
        tap(d => {
          this.cedulaData = d;
          console.log('Datos de cédula recibidos:', d);
        }),
        // Encadena la llamada al backend sin anidar subscribes
        switchMap(({ idSolicitudEvaluacion, faseEvaluacion }) =>
          this.capturaCedulaService.getResultadoEvaluacion(idSolicitudEvaluacion, faseEvaluacion)
          .pipe(
            tap(resultado => {
              this.configFlujos(resultado);
              // Actualiza el estado de alerta de riesgo en el servicio.
              this.capturaCedulaService.setIsConfiguradaAlertaRiesgo(resultado.isConfiguradaAlertaRiesgo);
            }),
            catchError(err => {
              console.error('Error al obtener resultado de evaluación:', err);
              this.toastService.show('Error al obtener resultado de evaluación', 'error');
              return EMPTY; // corta solo esta rama y mantiene viva la suscripción principal
            })
          )
        ),
        catchError(err => {
          // Errores de la fuente cedulaData$
          this.toastService.show('Error al cargar datos de cédula: ' + err, 'error');
          return EMPTY;
        })
      )
      .subscribe();
  }

  private configFlujos(resultadoEvaluacion: ResultadoEvaluacionDTO): void {
    this.resultadoEvaluacion = resultadoEvaluacion;
    console.log('Configurando flujos con resultado:', resultadoEvaluacion);
    // Configura los flujos de trabajo según el resultado de la evaluación 
    if (resultadoEvaluacion.isConfiguradaAlertaRiesgo == false) {
      // Lógica para cuando hay alerta de riesgo
      this.flujosVisuales = [
        { value: 'ALERTA_RIESGO', label: 'Alerta de Riesgo', estatus: 'PENDIENTE' },
        { value: 'CAPTURA_CEDULA', label: 'Captura de Cédula', estatus: 'PENDIENTE' },
        { value: 'CEDULA_REVISION', label: 'Cédula en Revisión', estatus: 'PENDIENTE' },
        { value: 'CEDULA_SUPERVISION', label: 'Cédula en Supervisión', estatus: 'PENDIENTE' },
      ];
      this.toastService.show('La evaluación para esta prueba, aún no tiene configurada una alerta de riesgo.', 'warning');
    } else {
      const estatusActual = resultadoEvaluacion.estatusCedula;
      console.log('Estatus actual de la cédula:', estatusActual, TipoCedulaProcesar.CAPTURA_CEDULA);
      if (estatusActual == TipoCedulaProcesar.CAPTURA_CEDULA) {
        this.flujosVisuales = [
          { value: 'ALERTA_RIESGO', label: 'Alerta de Riesgo', estatus: 'PROCESADA' },
          { value: 'CAPTURA_CEDULA', label: 'Captura de Cédula', estatus: 'ACTUAL' },
          { value: 'CEDULA_REVISION', label: 'Cédula en Revisión', estatus: 'PENDIENTE' },
          { value: 'CEDULA_SUPERVISION', label: 'Cédula en Supervisión', estatus: 'PENDIENTE' },
        ];
      }
      else if (estatusActual == TipoCedulaProcesar.CEDULA_CORRECCION) {
        this.flujosVisuales = [
          { value: 'ALERTA_RIESGO', label: 'Alerta de Riesgo', estatus: 'PROCESADA' },
          { value: 'CAPTURA_CEDULA', label: 'Captura de Cédula', estatus: 'ACTUAL' },
          { value: 'CEDULA_REVISION', label: 'Cédula en Revisión', estatus: 'PENDIENTE' },
          { value: 'CEDULA_SUPERVISION', label: 'Cédula en Supervisión', estatus: 'PENDIENTE' },
        ];
      }
      else if (estatusActual == TipoCedulaProcesar.CEDULA_REVISION) {
        this.flujosVisuales = [
          { value: 'ALERTA_RIESGO', label: 'Alerta de Riesgo', estatus: 'PROCESADA' },
          { value: 'CAPTURA_CEDULA', label: 'Captura de Cédula', estatus: 'PROCESADA' },
          { value: 'CEDULA_REVISION', label: 'Cédula en Revisión', estatus: 'ACTUAL' },
          { value: 'CEDULA_SUPERVISION', label: 'Cédula en Supervisión', estatus: 'PENDIENTE' },
        ];
      }
      else if (estatusActual == TipoCedulaProcesar.CEDULA_SUPERVISION) {
        this.flujosVisuales = [
          { value: 'ALERTA_RIESGO', label: 'Alerta de Riesgo', estatus: 'PROCESADA' },
          { value: 'CAPTURA_CEDULA', label: 'Captura de Cédula', estatus: 'PROCESADA' },
          { value: 'CEDULA_REVISION', label: 'Cédula en Revisión', estatus: 'PROCESADA' },
          { value: 'CEDULA_SUPERVISION', label: 'Cédula en Supervisión', estatus: 'ACTUAL' },
        ];
      }
      else {
        // Si el estatus no coincide con ninguno conocido, marca todo como pendiente
        this.flujosVisuales = [
          { value: 'ALERTA_RIESGO', label: 'Alerta de Riesgo', estatus: 'PROCESADA' },
          { value: 'CAPTURA_CEDULA', label: 'Captura de Cédula', estatus: 'PROCESADA' },
          { value: 'CEDULA_REVISION', label: 'Cédula en Revisión', estatus: 'PROCESADA' },
          { value: 'CEDULA_SUPERVISION', label: 'Cédula en Supervisión', estatus: 'PROCESADA' },
        ];
      }
    }
  }

  // mapeo de clases CSS por estatus
  public estatusClassMap: Record<string, string> = {
    PENDIENTE: 'bi-hourglass-split text-primary',
    ACTUAL: 'bi-check-circle-fill text-success',
    PROCESADA: 'bi-pin-angle-fill text-secondary'
  };


  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
