import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';

@Component({
  selector: 'app-alerta-riesgo',
  imports: [CommonModule, NgxPaginationModule, FormsModule, NotificacionComponent],
  templateUrl: './alerta-riesgo.component.html',
  styleUrl: './alerta-riesgo.component.css'
})
export class AlertaRiesgoComponent {

  // Filtros
  public filtroRFC: string = '';
  public filtroNombre: string = '';
  public filtroFechaEvaluacion: Date | null = null;

  public lstPruebasEvaluacion: any[] = [];
  public page: number = 1;
  public pageSize: number = 10;

  public evaluacion: string | null = '';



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

}
