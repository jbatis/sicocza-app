import { Component, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { ConsultaAlertaRiesgoComponent } from '../../consulta-alerta-riesgo/consulta-alerta-riesgo.component';
import { InformePruebaComponent } from '../informe-prueba/informe-prueba.component';
import { DiagnosticoCedulaComponent } from '../diagnostico-cedula/diagnostico-cedula.component';
import { catchError, EMPTY, merge, Subject, takeUntil, tap } from 'rxjs';
import { CedulaData } from '../../models/evaluacion-resultados.model';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';
import { CapturaCedulaService } from '../../services/captura-cedula.service';
import { EvaluacionPsicologicaComponent } from '../evaluaciones/evaluacion-psicologica/evaluacion-psicologica.component';
import { FaseEvaluacionEnum } from '../../../../../commons/enums/fase-evaluacion.enum';
import { CommonModule } from '@angular/common';
import { CorreccionesPruebaComponent } from '../correcciones-prueba/correcciones-prueba.component';
import { EvaluacionMedicaComponent } from '../evaluaciones/evaluacion-medica/evaluacion-medica.component';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { ConfirmacionComponent } from '../../../../../commons/confirmacion/confirmacion.component';
import { PruebaStore } from '../../services/prueba-store.service';
import { EvaluacionSocioeconomicaComponent } from '../evaluaciones/evaluacion-socioeconomica/evaluacion-socioeconomica.component';
import { EvaluacionPsicotecnicaComponent } from '../evaluaciones/evaluacion-psicotecnica/evaluacion-psicotecnica.component';
import { PruebaToxicologicaComponent } from '../evaluaciones/prueba-toxicologica/prueba-toxicologica.component';

@Component({
  selector: 'app-desarrollo-captura-cedula',
  imports: [
    CommonModule,
    ConsultaAlertaRiesgoComponent,
    InformePruebaComponent,
    DiagnosticoCedulaComponent,
    EvaluacionPsicologicaComponent,
    CorreccionesPruebaComponent,
    EvaluacionMedicaComponent,
    NotificacionComponent,
    ConfirmacionComponent,
    EvaluacionSocioeconomicaComponent,
    EvaluacionPsicotecnicaComponent,
    PruebaToxicologicaComponent
  ],
  templateUrl: './desarrollo-captura-cedula.component.html',
  styleUrls: ['./desarrollo-captura-cedula.component.css'],
  providers: [PruebaStore]
})
export class DesarrolloCapturaCedulaComponent implements OnInit, OnDestroy {

  @Input({ required: true, alias: 'faseEvaluacion' })
  public faseEvaluacion: FaseEvaluacionEnum | undefined;

  private destroy$ = new Subject<void>();
  public cedulaData: CedulaData | null = null;
  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  public constructor(
    private capturaCedulaService: CapturaCedulaService,
    public toastService: NotificacionService) {}

  ngOnInit(): void {
    const cedula$ = this.capturaCedulaService.cedulaData$.pipe(
      tap(data => this.cedulaData = data),
      catchError(err => {
        this.toastService.show('Error al cargar datos de cédula: ' + err, 'error');
        return EMPTY;
      })
    );

    const alerta$ = this.capturaCedulaService.isConfiguradaAlertaRiesgo$.pipe(
      tap(v => this.isHabilitadoGuardar.set(v)),
      catchError(err => {
        this.toastService.show('Error al consultar alerta de riesgo: ' + err, 'error');
        return EMPTY;
      })
    );

    merge(cedula$, alerta$)
      .pipe(takeUntil(this.destroy$))
      .subscribe();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
