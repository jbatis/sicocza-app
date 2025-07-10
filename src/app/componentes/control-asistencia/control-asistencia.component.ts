import { saveAs } from 'file-saver';
import { SolicitudControlAsistenciaService } from './service/solicitud-control-asistencia.service';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { filtrado, ICsvProgramadasPorPeriodo, ISolicitudControlAsistenciaResumen } from './solicitud-control-asistencia.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfirmacionComponent } from '../commons/confirmacion/confirmacion.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AmPmPipe } from '../pipes/ampm.pipe';
import { NotificacionComponent } from '../commons/notificacion/notificacion.component';
import { NotificacionService } from '../commons/notificacion/notificacion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-control-asistencia',
  imports: [
    CommonModule,
    FormsModule,
    ConfirmacionComponent,
    NotificacionComponent,
    NgxPaginationModule,
    AmPmPipe
  ],
  templateUrl: './control-asistencia.component.html',
  styleUrl: './control-asistencia.component.css'
})
export class ControlAsistenciaComponent implements OnInit{


  // Filtro para la búsqueda de solicitudes de evaluación.
  public filtro: filtrado = { fechaInicial: null, fechaFinal: null };
  // Indica el número de página actual para la paginación.
  public page = 1;
  // Indica el número de elementos por página para la paginación.
  public pageSize = 100;
  // Lista de solicitudes de evaluación.
  public lstSolicitudFaseEvaluacionResumen: ISolicitudControlAsistenciaResumen[] = [];
  // Lista de resultados para el csv
  public lstCsvResul: ICsvProgramadasPorPeriodo[] = [];


  /**
   * Constructor de la clase ControlAsistenciaComponent.
   * @param router Servicio de ruteo.
   * @param solicitudControlAsistenciaService Servicio del control de asistencia.
   * @param toastService Servicio de notificaciones.
   */
  constructor(private router: Router,
    private solicitudControlAsistenciaService: SolicitudControlAsistenciaService,
    private toastService: NotificacionService) {
  }
  /**
   * Realiza la búsqueda de solicitudes control de asistencia.
   * @param filtro 
   */
  public buscar(filtro:filtrado) {
    if (filtro.fechaInicial && filtro.fechaFinal) {
      this.solicitudControlAsistenciaService.getAllByFechaInicialFinal(
        filtro.fechaInicial, filtro.fechaFinal).subscribe({
          next: (result) => {
            this.lstSolicitudFaseEvaluacionResumen = result;
          },
          error: (e: any) => {
            if (e.error && e.error.message) {
              this.toastService.show(e.error.message, 'error');
            } else {
              this.toastService.show("Error al listas la solicitudes del control de asistencia", 'error');
            }
          }
        });
    this.filtro = filtro;
    this.solicitudControlAsistenciaService.setPeriodoDeBusqueda(filtro);
    }
  }

  /**
   * se consume el servicio para obtener el periodo de busqueda
   */
  public conservarPerdiodoBusqueda(){
    this.solicitudControlAsistenciaService.getPeriodoBusqueda().subscribe({
      next:(data) => {
        if(data){
          this.filtro = data;  
        }
      }}
    );
  }

  /**
   * Exporta las solicitudes control de asistencia a un archivo CSV.
   */
  public exportarExcel() {
    if (this.filtro.fechaInicial && this.filtro.fechaFinal) {
      this.solicitudControlAsistenciaService.getAllByFechaInicialFinalCsv(
        this.filtro.fechaInicial, this.filtro.fechaFinal).subscribe(
          {
            next: (result) => {
              this.lstCsvResul = result;
              this.descargaExcel(this.lstCsvResul);
            },
            error: (e: any) => {
              if (e.error && e.error.message) {
                this.toastService.show(e.error.message, 'error');
              } else {
                this.toastService.show("Error al Descargar la solicitudes del control de asistencia", 'error');
              }
            }
          });
    }
  }

  /**
   * Revibe una lista de tipo ICsvProgramadasPorPeriodo
   * @param lstCsvResul 
   */
  public descargaExcel(lstCsvResul: ICsvProgramadasPorPeriodo[]){
    const headers = ['NOMBRE', 'RFC', 'MOTIVO_EVALUACION','FASE_EVALUACION','SEDE_EVALUACION','FECHA_EVALUACION','HORA_EVALUACION','ASISTENCIA'];
    const csvData = [
       headers,
       lstCsvResul.map(item => [item.nombreServidorPublico, item.rfcServidorPublico, item.dsMotivoEvaluacion, item.dsFaseEvaluacion, item.dsSedeEvaluacion, item.fechaEvaluacion, item.horaEvaluacion, item.dsRegistroAsistencia,';'])
     ];
    const csvString = csvData.map(row => row.join(',')).join('\n').replaceAll(';,',"\n");
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'solicitud-control-asistencia.csv');
  }  

  /**
   * Pasan en el estado del componente la solicitud
   * @param solicitud 
   */
  public validarCandidato(solicitud: ISolicitudControlAsistenciaResumen) {
    this.router.navigate(['/control-asistencia/validar-candidato'], {
      state: { idSolicitudEvaluacion: solicitud.idSolicitudEvaluacion }
    });
  }

  /**
   * Pasan en el estado del componente la solicitud
   * @param solicitud 
   */
  public capturarAsistencia(solicitud: ISolicitudControlAsistenciaResumen) {
    this.router.navigate(['/control-asistencia/recepcion-asistencia'], {
      state: { solicitud: solicitud }
    });

  }

  ngOnInit(): void {
    this.conservarPerdiodoBusqueda();
    this.buscar(this.filtro);
  }

}
