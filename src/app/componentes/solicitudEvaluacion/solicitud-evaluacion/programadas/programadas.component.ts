import { CommonModule, Location } from '@angular/common';
import { AfterViewInit, Component, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tooltip } from 'bootstrap';
import { Router } from '@angular/router';
import { SolicitudEvaluacionServiceService } from '../../service/solicitud-evaluacion.service';
import { FlujoSolicitudEvaluacion } from '../../solicitud-evaluacion.model';
import dayjs from 'dayjs/esm';
import { NgxPaginationModule } from 'ngx-pagination';
import { DayjsDatePipe } from '../../../pipes/dayjs-date.pipe';
import { from, Observable, timer } from 'rxjs';
import { ConfirmacionComponent } from '../../../commons/confirmacion/confirmacion.component';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';

interface Evaluacion {
  nombre: string;
  rfc: string;
  motivo: string;
  institucion: string;
  fechaInicial: string;
}

@Component({
  selector: 'app-programadas',
  imports: [
    CommonModule, 
    FormsModule, 
    NgxPaginationModule, 
    DayjsDatePipe, 
    ConfirmacionComponent,
    NotificacionComponent],
  templateUrl: './programadas.component.html',
  styleUrl: './programadas.component.css'
})
export class ProgramadasComponent implements AfterViewInit, OnDestroy, OnInit {

  private tooltips: Tooltip[] = [];

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  private toastService = inject(NotificacionService);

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

  constructor(
    private router: Router, 
    private location: Location, 
    private solicitudEvaluacionService: SolicitudEvaluacionServiceService) { }

  public ngOnInit(): void {
    // solo obtenermos las solicides programadas.
    this.solicitudEvaluacionService.tareasProgramadas$.subscribe(tareas => this.tareasProgramadas = tareas);
  }

  public ngAfterViewInit(): void {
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


// Muestra un diálogo de confirmación y devuelve un Observable<boolean>
  private mostrarDialogoConfirmacion(): Observable<boolean> {
    const msg = "¿Estás seguro de guardar la programación?";
    return from(this.confirmDialog.confirm(msg))
  }

  public doReprogramarSolicitud(solicitud: FlujoSolicitudEvaluacion) {
    this.mostrarDialogoConfirmacion().subscribe( 
      confirmado => {
        // si el usuario confirma que si decea guardar, entonces... 
        if (confirmado == true) {
          this.solicitudEvaluacionService.doReprogramarSolicitud(solicitud).subscribe({
            next: (response) => {
              this.toastService.show('Se cambio estatus a Reprogramada.', 'success');
              timer(1000).subscribe(() => {
                this.location.back();
              });
            },
            error: (error) => {
              console.error('Error en el proceso:', error);
              this.toastService.show('Error en en guardado!', 'error');
            }
          });
        }
      })
  }

  public doConsultaSolicitud(solicitud: FlujoSolicitudEvaluacion) { 
    let idProceso = solicitud.id;
    this.router.navigate(['/solicitud-evaluacion/programar-solicitud', idProceso, true]);
  }

}
