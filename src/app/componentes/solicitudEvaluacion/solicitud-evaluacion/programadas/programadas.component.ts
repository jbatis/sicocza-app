import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tooltip } from 'bootstrap';
import { Router } from '@angular/router';
import { SolicitudEvaluacionServiceService } from '../../service/solicitud-evaluacion.service';
import { FlujoSolicitudEvaluacion } from '../../solicitud-evaluacion.model';
import dayjs from 'dayjs/esm';
import { NgxPaginationModule } from 'ngx-pagination';
import { DayjsDatePipe } from '../../../pipes/dayjs-date.pipe';
import { ReplaceUnderscorePipe } from '../../../pipes/replace-underscore.pipe';

interface Evaluacion {
  nombre: string;
  rfc: string;
  motivo: string;
  institucion: string;
  fechaInicial: string;
}

@Component({
  selector: 'app-programadas',
  imports: [CommonModule, FormsModule, NgxPaginationModule, DayjsDatePipe, ReplaceUnderscorePipe],
  templateUrl: './programadas.component.html',
  styleUrl: './programadas.component.css'
})
export class ProgramadasComponent implements AfterViewInit, OnDestroy {

  private tooltips: Tooltip[] = [];

  // Paginación
  public page = 1;
  public pageSize = 10;

  // Filtro
  public filtro = {
    nombre: '',
    rfc: '',
    fechaSolicitud: '',
    institucion: '',
    motivoEvaluacion: '',
  };

  private tareasProgramadas: FlujoSolicitudEvaluacion[] = [];

  constructor(private router: Router, private solicitudEvaluacionService: SolicitudEvaluacionServiceService) { }

  public ngAfterViewInit(): void {
    // solo obtenermos las solicides programadas.
    this.solicitudEvaluacionService.tareasProgramadas$.subscribe(tareas => this.tareasProgramadas = tareas);
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach(tooltipEl => new Tooltip(tooltipEl));
    this.tooltips = Array.from(tooltipTriggerList).map(el => new Tooltip(el));
  }


  get datosFiltrados() {
    return this.tareasProgramadas.filter(solicitud => {
      const nombreCompleto = `${solicitud.sp.nombres} ${solicitud.sp.apellidoPaterno} ${solicitud.sp.apellidoMaterno}`.toLowerCase();
      const fechaSolicitudFormatted = solicitud.sp.fechaSolicitud
        ? dayjs(solicitud.sp.fechaSolicitud).format('DD/MM/YYYY') : '';
      // Convertir la fecha ingresada en el input a Dayjs
      const fechaFiltro = this.filtro.fechaSolicitud ? dayjs(this.filtro.fechaSolicitud) : null;
      return (
        nombreCompleto.includes(this.filtro.nombre.toLowerCase()) &&
        solicitud.sp.rfc?.toLowerCase().includes(this.filtro.rfc.toLowerCase()) &&
        (!fechaFiltro || fechaFiltro.format('DD/MM/YYYY') === fechaSolicitudFormatted) &&
        solicitud.sp.institucionSolicitante?.label.toLowerCase().includes(this.filtro.institucion.toLowerCase()) &&
        solicitud.sp.motivoEvaluacion?.label.toLowerCase().includes(this.filtro.motivoEvaluacion.toLowerCase()) 
      );
    });
  }

  public ngOnDestroy(): void {
    // Destruir los tooltips para que desaparezcan
    this.tooltips.forEach(tooltip => tooltip.dispose());
    this.tooltips = [];
  }

  public exportarExcel() {

  }

  public doProgramarSolicitud(solicitud: FlujoSolicitudEvaluacion) {
    console.info(solicitud);
  }

}
