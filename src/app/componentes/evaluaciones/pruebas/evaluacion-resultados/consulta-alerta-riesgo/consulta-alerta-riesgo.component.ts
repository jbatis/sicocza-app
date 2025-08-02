import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { HallazgosAreasModel } from '../models/evaluacion-resultados.model';
import { AlertaRiesgoPruebaService } from '../../../../investigacion/service/alerta-riesgo-prueba.service';
import { combineLatest, EMPTY, Subject, switchMap, takeUntil } from 'rxjs';
import { FaseEvaluacionDetalleRecord } from '../../../../commons/models/alerta-riesgo.model';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';

@Component({
  selector: 'app-consulta-alerta-riesgo',
  imports: [
    CommonModule,
    NotificacionComponent
  ],
  templateUrl: './consulta-alerta-riesgo.component.html',
  styleUrl: './consulta-alerta-riesgo.component.css'
})
export class ConsultaAlertaRiesgoComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();
  public faseEvaluacionDetalle: FaseEvaluacionDetalleRecord | null = null;
  public hallazgos: HallazgosAreasModel[] = [];

  constructor(
    private alertaRiesgoPruebaService: AlertaRiesgoPruebaService,
    public toastService: NotificacionService) {}

  ngOnInit(): void {
    this.doInitApp();
  }


  // permite cargar los datos iniciales del componente
  // y subscribirse a los cambios de datos de evaluación y detalle de evaluación.
  private doInitApp(): void {
    // Combinar los primeros dos observables
    combineLatest([
      this.alertaRiesgoPruebaService.evaluacionDetalleSubscriber$
    ]).pipe(
      switchMap(([detalle]) => {
        // Procesar datos de evaluación
        this.procesarDetalleEvaluacion(detalle);
        // Si hay detalle, cargar alertas; si no, retornar observable vacío
        return detalle?.idSolicitudEvaluacion 
          ? this.alertaRiesgoPruebaService.getAllByIdSolicitudEvaluacion(detalle.idSolicitudEvaluacion)
          : EMPTY;
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (alertas) => this.procesarAlertas(alertas),
      error: (err) => this.handleError('Alertas de riesgo', err)
    });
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
    } else {
      this.toastService.show('No se encontraron alertas de riesgo.', 'warning');
    }
  }

  private procesarDetalleEvaluacion(detalle: FaseEvaluacionDetalleRecord | null): void {
    if (detalle) {
      this.faseEvaluacionDetalle = detalle;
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
