import { Component, OnInit } from '@angular/core';
import { FiltroDetalleInvestigaciones, IInvestigacionesEvaluacionResumen } from '../models/investigacion-antecedentes.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { CapturaInvestigacionService } from '../service/captura-investigacion.service';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-captura-investigacion',
  imports: [CommonModule, FormsModule, NgxPaginationModule, NotificacionComponent],
  templateUrl: './captura-investigacion.component.html'
})
export class CapturaInvestigacionComponent implements OnInit {

  // Filtro para las investigaciones
  public filtro: FiltroDetalleInvestigaciones;
  public investigaciones: IInvestigacionesEvaluacionResumen[] = [];

  // Paginación
  public page = 1;
  public pageSize = 10;

  constructor(
    private router: Router,
    private capturaInvestigacionService: CapturaInvestigacionService,
    private toastService: NotificacionService) {
    this.filtro = {
      rfc: '',
      nombre: ''
    };
  }

  ngOnInit(): void {
    this.capturaInvestigacionService.getResumenInvestigaciones().
    subscribe({
      next: (response) => {
        this.investigaciones = response.body || [];
        if (this.investigaciones.length === 0) {
          this.toastService.show('No se encontraron investigaciones.', 'success');
        } else {
          this.investigaciones.map(investigacion => {
            investigacion.fechaEvaluacion = new Date(investigacion.fechaEvaluacion).toLocaleDateString();
            if (investigacion.estatusInvestigacion == null || investigacion.estatusInvestigacion === 0) {
              investigacion.dsEstatusInvestigacion = 'Pendiente'
            } else if (investigacion.estatusInvestigacion === 1) {
              investigacion.dsEstatusInvestigacion = 'Captura';
            } else if (investigacion.estatusInvestigacion === 2) {
              investigacion.dsEstatusInvestigacion = 'Concluida';
            } 
          })
        }
      }, error: (error) => {
        console.error('Error al obtener las investigaciones:', error);
        this.toastService.show('Error en en guardado!', 'error');
      }
    });
  }

  get datosFiltrados() {
    return this.investigaciones.filter(registro => {
      const nombreCompleto = `${registro.nombre} ${registro.apellidoPaterno} ${registro.apellidoMaterno}`.toLowerCase();
      const rfc = registro.rfc?.toLowerCase() || '';
      return (
        nombreCompleto.includes(this.filtro.nombre.toLowerCase()) &&
        rfc.includes(this.filtro.rfc.toLowerCase())
      );
    });
  }

  public doConsultaRegistro(item: IInvestigacionesEvaluacionResumen) {
    let idSolicitudEvaluacion = item.idSolicitudEvaluacion;
    this.router.navigate(['/investigacion-antecedentes/antecedente-detail', idSolicitudEvaluacion]);


  }

}
