import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination'
import { Tooltip } from 'bootstrap';
import { SolicitudEvaluacionServiceService } from '../../service/solicitud-evaluacion.service';
import { FlujoSolicitudEvaluacion } from '../../solicitud-evaluacion.model';
import { ReplaceUnderscorePipe } from '../../../pipes/replace-underscore.pipe';
import { EstatusFlujo } from '../../../commons/enums/estatus.flujo.enum';
import dayjs from 'dayjs/esm';
import { DayjsDatePipe } from '../../../pipes/dayjs-date.pipe';

@Component({
  selector: 'app-por-atender',
  imports: [CommonModule, RouterModule, NgxPaginationModule, FormsModule, ReplaceUnderscorePipe, DayjsDatePipe],
  templateUrl: './por-atender.component.html',
  styleUrl: './por-atender.component.css'
})
export class PorAtenderComponent implements AfterViewInit, OnDestroy, OnInit {

  private tooltips: Tooltip[] = [];

  public estatuSolicitud = [EstatusFlujo.POR_ATENDER, EstatusFlujo.REPROGRAMADA];

  // Paginación
  public page = 1;
  public pageSize = 10;

  // Filtro
  public filtro = {
    nombre: '',
    rfc: '',
    fechaSolicitud: '',
    institucion: '',
    estatus: ''
  };
  
  private tareasPorProgramar: FlujoSolicitudEvaluacion[] = [];

  constructor(private router: Router, private solicitudEvaluacionService: SolicitudEvaluacionServiceService) { }

  ngOnInit(): void {
    // solo obtenermos las solicides por atender y reprogramadas.
    this.solicitudEvaluacionService.tareasPorProgramar$.subscribe(tareas => this.tareasPorProgramar = tareas);
  }

  get datosFiltrados() {
    return this.tareasPorProgramar.filter(solicitud => {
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
        solicitud.sp.estatusEvaluacion?.replace('_', ' ').includes(this.filtro.estatus)
      );
    });
  }

  public ngAfterViewInit(): void {
    // inicializar los tooltips.
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    this.tooltips = Array.from(tooltipTriggerList).map(el => new Tooltip(el));
  }

  public ngOnDestroy(): void {
    // Destruir los tooltips para que desaparezcan
    this.tooltips.forEach(tooltip => tooltip.dispose());
    this.tooltips = [];
  }

  public exportarExcel() {

  }

  public doAgregaRegistro() {
    this.router.navigate(['/solicitud-evaluacion/nueva-solicitud']);
  }

  public doProgramarSolicitud(solicitud: FlujoSolicitudEvaluacion) {
    let idProceso = solicitud.id;
    this.router.navigate(['/solicitud-evaluacion/programar-solicitud', idProceso]);
  }

  public doEditaSolicitud(solicitud: FlujoSolicitudEvaluacion) {
    let idProceso = solicitud.id;
    this.router.navigate(['/solicitud-evaluacion/edita-solicitud', idProceso]);
  }


}
