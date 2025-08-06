import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnDestroy } from '@angular/core';
import { HallazgosAreasModel } from '../models/evaluacion-resultados.model';
import { AlertaRiesgoPruebaService } from '../../../../investigacion/service/alerta-riesgo-prueba.service';
import { Subject, takeUntil } from 'rxjs';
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
export class ConsultaAlertaRiesgoComponent implements OnDestroy, OnChanges {

  private destroy$ = new Subject<void>();
  public hallazgos: HallazgosAreasModel[] = [];

  @Input({required: true, alias: 'idSolicitudEvaluacion'})
  public idSolicitudEvaluacion: number | null = null;

  constructor(
    private alertaRiesgoPruebaService: AlertaRiesgoPruebaService,
    public toastService: NotificacionService) {}

  ngOnChanges(): void {
    this.doInitApp();
  }

  // permite cargar los datos iniciales del componente
  // y subscribirse a los cambios de datos de evaluación y detalle de evaluación.
  private doInitApp(): void {
    if (!this.idSolicitudEvaluacion) {
      this.toastService.show('ID de solicitud de evaluación no proporcionado.', 'error');
      return;
    }
    this.alertaRiesgoPruebaService.getAllByIdSolicitudEvaluacion(this.idSolicitudEvaluacion)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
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
