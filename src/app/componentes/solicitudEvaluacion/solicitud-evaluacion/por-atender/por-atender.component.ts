import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination'
import { Tooltip } from 'bootstrap';
import { SolicitudEvaluacionServiceService } from '../../service/solicitud-evaluacion.service';
import { ReplaceUnderscorePipe } from '../../../pipes/replace-underscore.pipe';
import dayjs from 'dayjs/esm';
import { DayjsDatePipe } from '../../../pipes/dayjs-date.pipe';
import { SolicitudEvaluacionResumen } from '../../solicitud-evaluacion.model';
import { EstatusFlujoEnum, EstatusFlujoLabels } from '../../../commons/enums/estatus.flujo.enum';
import { TieneAccesoDirective } from '../../../commons/directives/tiene-acceso.directive';

@Component({
  selector: 'app-por-atender',
  imports: [CommonModule, RouterModule, NgxPaginationModule, FormsModule, ReplaceUnderscorePipe, DayjsDatePipe, TieneAccesoDirective],
  templateUrl: './por-atender.component.html',
  styleUrl: './por-atender.component.css'
})
export class PorAtenderComponent implements AfterViewInit, OnDestroy, OnInit {

  private tooltips: Tooltip[] = [];

  // Inicializamos los estatus validos para las solicitudes por atender.
  public estatuSolicitud = [ 
    EstatusFlujoLabels[EstatusFlujoEnum.POR_ATENDER],  
    EstatusFlujoLabels[EstatusFlujoEnum.RE_PROGRAMADA]];

  // Paginación
  public page = 1;
  public pageSize = 100;

  // Filtro
  public filtro = {
    nombre: '',
    rfc: '',
    fechaSolicitud: '',
    institucion: '',
    estatus: ''
  };
  
  private tareasPorProgramar: SolicitudEvaluacionResumen[] = [];

  constructor(private router: Router, private solicitudEvaluacionService: SolicitudEvaluacionServiceService) { }

  ngOnInit(): void {
    // solo obtenermos las solicides por atender.
    this.solicitudEvaluacionService.tareasPorProgramar$.subscribe(tareas => this.tareasPorProgramar = tareas);
  }

  get datosFiltrados(): SolicitudEvaluacionResumen[] {
    return this.tareasPorProgramar.filter(solicitud => {
      const nombreCompleto = `${solicitud.nombre} ${solicitud.apellidoPaterno} ${solicitud.apellidoMaterno}`.toLowerCase();
      const fechaSolicitudFormatted = solicitud.fechaSolicitud ? dayjs(solicitud.fechaSolicitud).format('DD/MM/YYYY') : '';
      // Convertir la fecha ingresada en el input a Dayjs
      const fechaFiltro = this.filtro.fechaSolicitud ? dayjs(this.filtro.fechaSolicitud) : null;
      return (
        nombreCompleto.includes(this.filtro.nombre.toLowerCase()) &&
        solicitud.rfc?.toLowerCase().includes(this.filtro.rfc.toLowerCase()) &&
        (!fechaFiltro || fechaFiltro.format('DD/MM/YYYY') === fechaSolicitudFormatted) &&
        solicitud.institucion.toLowerCase().includes(this.filtro.institucion.toLowerCase()) &&
        solicitud.estatus?.includes(this.filtro.estatus)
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

  public doProgramarSolicitud(solicitud: SolicitudEvaluacionResumen) {
    let idSolicitud = solicitud.id;
    this.router.navigate(['/solicitud-evaluacion/programar-solicitud', idSolicitud]);
  }

  public doEditaSolicitud(solicitud: SolicitudEvaluacionResumen) {
    let idSolicitud = solicitud.id;
    this.router.navigate(['/solicitud-evaluacion/edita-solicitud', idSolicitud]);
  }


}
