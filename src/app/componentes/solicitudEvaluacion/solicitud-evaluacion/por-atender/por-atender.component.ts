import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination'
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';

@Component({
  selector: 'app-por-atender',
  imports: [CommonModule, RouterModule, NgxPaginationModule, FormsModule],
  templateUrl: './por-atender.component.html',
  styleUrl: './por-atender.component.css'
})
export class PorAtenderComponent {

  constructor(private router: Router) { }  

  solicitudes = Array.from({ length: 500 }, (_, i) => ({
    nombre: `Usuario ${i + 1}`,
    rfc: `RFC${i + 1}XYZ`,
    fechaSolicitud: `2024-02-${(i % 28) + 1}`,
    institucion: `Institución ${(i % 10) + 1}`  
  }));

  // Paginación
  page = 1;
  pageSize = 10;

  // Filtros
  filtroRFC = '';
  filtroFecha = '';
  filtroInstitucion = '';

  get datosFiltrados() {
    return this.solicitudes.filter(s =>
      (this.filtroRFC ? s.rfc.includes(this.filtroRFC) : true) &&
      (this.filtroFecha ? s.fechaSolicitud.includes(this.filtroFecha) : true) &&
      (this.filtroInstitucion ? s.institucion.includes(this.filtroInstitucion) : true)
    );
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
