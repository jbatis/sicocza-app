import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination'
import { Tooltip } from 'bootstrap';
import { SolicitudEvaluacionServiceService } from '../../service/solicitud-evaluacion.service';
import { FlujoSolicitudEvaluacion } from '../../solicitud-evaluacion.model';

@Component({
  selector: 'app-por-atender',
  imports: [CommonModule, RouterModule, NgxPaginationModule, FormsModule],
  templateUrl: './por-atender.component.html',
  styleUrl: './por-atender.component.css'
})
export class PorAtenderComponent implements AfterViewInit, OnDestroy, OnInit {

  private tooltips: Tooltip[] = [];

  public estatuSolicitud = ['Por Atender', 'Reprogramada'];

  constructor(
    private router: Router, 
    private solicitudEvaluacionService: SolicitudEvaluacionServiceService) { }

/*   solicitudes = Array.from({ length: 500 }, (_, i) => ({
    nombre: `Usuario ${i + 1}`,
    rfc: `RFC${i + 1}XYZ`,
    fechaSolicitud: `2024-02-${(i % 28) + 1}`,
    institucion: `Institución ${(i % 10) + 1}`,
    estatus: 'POR PROGRAMAR'
  })); */

  // Paginación
  page = 1;
  pageSize = 10;

  // Filtros
  public filtroRFC = '';
  public filtroNombre = '';
  public filtroFecha = '';
  public filtroInstitucion = '';
  public filtroEstatus = '';

  private tareasPorProgramar: FlujoSolicitudEvaluacion[] = [];

  ngOnInit(): void {
    this.solicitudEvaluacionService.getFlujoSolicitudEvaluacion().subscribe((data) => {
      console.log(data);
      this.tareasPorProgramar = data;
    });
  }

  get datosFiltrados() {
    return this.tareasPorProgramar;
   /*  return tareasPorProgramar.filter(s =>
      (this.filtroRFC ? s.rfc.includes(this.filtroRFC) : true) &&
      (this.filtroFecha ? s.fechaSolicitud.includes(this.filtroFecha) : true) &&
      (this.filtroInstitucion ? s.institucion.includes(this.filtroInstitucion) : true)
    ); */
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

  exportarExcel() {

  }

  public doAgregaRegistro() {
    this.router.navigate(['/solicitud-evaluacion/nueva-solicitud']);
  }

  public doProgramarSolicitud() {
    this.router.navigate(['/solicitud-evaluacion/programar-solicitud']);
  }

}
