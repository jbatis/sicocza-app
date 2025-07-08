import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { Router } from '@angular/router';
import { CapturarAlertasRiesgoComponent } from "../capturar-alertas-riesgo/capturar-alertas-riesgo.component";

@Component({
  selector: 'app-alerta-riesgo',
  imports: [CommonModule, NgxPaginationModule, FormsModule, NotificacionComponent],
  templateUrl: './alerta-riesgo.component.html',
  styleUrl: './alerta-riesgo.component.css'
})
export class AlertaRiesgoComponent implements OnInit {

  constructor(private router: Router,) {}

  // Filtros
  public filtroRFC: string = '';
  public filtroNombre: string = '';
  public filtroFechaEvaluacion: Date | null = null;

  public lstPruebasEvaluacion: any[] = [];
  public page: number = 1;
  public pageSize: number = 10;

  public evaluacion: string | null = '';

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

  public alertasRiesgo() {
    this.router.navigate(['/evaluacion/resultados/capturar-alertas']);
  }

    public setDatosMokup(){
      this.lstPruebasEvaluacion = [
        {nombres: 'NOMBRES', rfc: 'RFC', fechaEvaluacion: '07-07-2025', horarioEvaluacion: '11:25', asistencia: 'ASISTENCIA'},
        {nombres: 'NOMBRES', rfc: 'RFC', fechaEvaluacion: '07-07-2025', horarioEvaluacion: '11:25', asistencia: 'ASISTENCIA'}
      ];
    }

    ngOnInit(): void {
      this.setDatosMokup();
    }

}
