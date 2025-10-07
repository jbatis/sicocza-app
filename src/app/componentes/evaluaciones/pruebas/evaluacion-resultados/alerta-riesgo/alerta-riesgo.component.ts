import { CommonModule } from '@angular/common';
import { Component, Input, input, OnChanges, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { Router } from '@angular/router';
import { FaseEvaluacionDetalleRecord } from '../../../../commons/models/alerta-riesgo.model';
import { AlertaRiesgoPruebaService } from '../../../../investigacion/service/alerta-riesgo-prueba.service';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { IDatosEvaluacionResultados } from '../models/evaluacion-resultados.model';

@Component({
  selector: 'app-alerta-riesgo',
  imports: [CommonModule, NgxPaginationModule, FormsModule, NotificacionComponent],
  templateUrl: './alerta-riesgo.component.html',
  styleUrl: './alerta-riesgo.component.css'
})
export class AlertaRiesgoComponent implements OnChanges {

  // Filtros
  public filtroRFC: string = '';
  public filtroNombre: string = '';
  public filtroFechaEvaluacion: Date | null = null;

  public lstPruebasEvaluacion: FaseEvaluacionDetalleRecord[] = [];
  public page: number = 1;
  public pageSize: number = 100;

  @Input({ required: true, alias: 'evaluacion' })
  public evaluacion: IDatosEvaluacionResultados | null = null;

  constructor(
    private router: Router, 
    private alertaRiesgoPruebaService: AlertaRiesgoPruebaService,
    private toastService: NotificacionService) {}

  ngOnChanges(): void {
    if (this.evaluacion) {
      this.cargarAlertas(this.evaluacion);
    }
  }

  private cargarAlertas(evaluacion: IDatosEvaluacionResultados): void {
    let idTipoPrueba = evaluacion.idTipoPrueba;
    this.alertaRiesgoPruebaService.getFasesEvaluacionDetallePorFaseYEvaluador(idTipoPrueba)
      .subscribe({
        next: (data) => {
          this.lstPruebasEvaluacion = data
          if (this.lstPruebasEvaluacion.length === 0) {
            // Aquí puedes mostrar una notificación si no hay datos
            console.warn('No se encontraron alertas de riesgo para la evaluación:', idTipoPrueba);
            this.toastService.show(`No se encontraron alertas de riesgo para la evaluación.`, 'warning');
          }
        }, error: (err) => {
          this.lstPruebasEvaluacion = [];
          this.toastService.show('Error al cargar las alertas de riesgo: ' + err.message, 'error');
        }
      });
  }

  public buscar() {
    // Implementar la lógica para exportar a Excel si es necesario
    console.log('Busqueda no implementado');
  }

  public exportarExcel() {
    // Implementar la lógica para exportar a Excel si es necesario
    console.log('Exportar a Excel no implementado');
  }

  public doAsignaEvaluador() {
    // Implementar la lógica para asignar evaluador si es necesario
    console.log('Asignar evaluador no implementado');
  }

  /** trackBy para mejorar rendimiento */
  public trackById(_: number, item: any): number {
    return item.idFaseEvaluacion;
  }

  public alertasRiesgo(evaluacion: FaseEvaluacionDetalleRecord): void {
    this.router.navigate(['/evaluacion/resultados/capturar-alertas']);
    this.alertaRiesgoPruebaService.doNotificaEvaluacionDetalle(evaluacion);
  }

}
