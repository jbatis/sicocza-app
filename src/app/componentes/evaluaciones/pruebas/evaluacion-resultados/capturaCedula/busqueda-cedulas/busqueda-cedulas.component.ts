import { Component, Input, OnChanges } from '@angular/core';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { CapturaCedulaAutorizadorRecord, CapturaCedulaRecord, CapturaCedulaRevisorRecord, IDatosEvaluacionResultados, TipoCedulaProcesar } from '../../models/evaluacion-resultados.model';
import { Router } from '@angular/router';
import { CapturaCedulaService } from '../../services/captura-cedula.service';
import { AmPmPipe } from '../../../../../pipes/ampm.pipe';
import dayjs from 'dayjs';

interface ColumnConfig {
  key: string;
  label: string;
  width?: string;
}

@Component({
  selector: 'app-busqueda-cedulas',
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    NotificacionComponent,
    AmPmPipe
  ],
  templateUrl: './busqueda-cedulas.component.html',
  styleUrl: './busqueda-cedulas.component.css'
})
export class BusquedaCedulasComponent implements OnChanges{

  @Input({required: true}) 
  public tipoCedulaProcesar: TipoCedulaProcesar | null = null;

  @Input({ required: true, alias: 'datosEvaluacion' })
  public datosEvaluacion: IDatosEvaluacionResultados | null = null;

  // Filtros
  public filtroNombre: string = '';
  public filtroRFC: string = '';
  public filtroFechaEvaluacion: string | Date | null = null;

  // Configuración de columnas dinámicas
  public columns: ColumnConfig[] = [];

  // Enum para facilitar el acceso en el template
  public TipoCedulaProcesar = TipoCedulaProcesar;

  // Datos de ejemplo y paginación
  public lstPruebasEvaluacion: (CapturaCedulaRecord | CapturaCedulaRevisorRecord | CapturaCedulaAutorizadorRecord)[] = [];
  public lstPruebasEvaluacionFiltradas: any[] = [];
  public pageSize: number = 100;
  public page: number = 1;

  public constructor(
    private capturaCedulaService: CapturaCedulaService,
    private router: Router) {
    
  }

  public ngOnChanges() {
    this.configureColumns();
    this.doCargaListadoCapturaCedula();
    this.aplicarFiltros(); // Aplicar filtros iniciales
  }

  private doCargaListadoCapturaCedula() {
    switch (this.tipoCedulaProcesar) {
      case TipoCedulaProcesar.CAPTURA_CEDULA:
        this.capturaCedulaService.getCapturaCedulaListadoPorPrueba(this.datosEvaluacion?.idTipoPrueba || 0)
          .subscribe({
            next: (data) => {
              this.lstPruebasEvaluacion = data;
              this.lstPruebasEvaluacionFiltradas = [...this.lstPruebasEvaluacion];
            },
            error: (err) => {
              console.error('Error al cargar listado de captura de cédula:', err);
            }
          });
        break;

        case TipoCedulaProcesar.CEDULA_REVISION:
        this.capturaCedulaService.getCapturaCedulaListadoRevisorPorPrueba(this.datosEvaluacion?.idTipoPrueba || 0)
          .subscribe({
            next: (data) => {
              this.lstPruebasEvaluacion = data;
              this.lstPruebasEvaluacionFiltradas = [...this.lstPruebasEvaluacion];
            },
            error: (err) => {
              console.error('Error al cargar listado de captura de cédula:', err);
            }
          });
          break;

      case TipoCedulaProcesar.CEDULA_SUPERVISION:
        this.capturaCedulaService.getCapturaCedulaListadoAutorizadorPorPrueba(this.datosEvaluacion?.idTipoPrueba || 0)
          .subscribe({
            next: (data) => {
              this.lstPruebasEvaluacion = data;
              this.lstPruebasEvaluacionFiltradas = [...this.lstPruebasEvaluacion];
            },
            error: (err) => {
              console.error('Error al cargar listado de captura de cédula:', err);
            }
          });
        break;

      default:
        console.warn('Tipo de cédula no reconocido:', this.tipoCedulaProcesar);
        this.lstPruebasEvaluacion = [];
        this.lstPruebasEvaluacionFiltradas = [];
    }      
  }

  private configureColumns() {
    if (!this.tipoCedulaProcesar) return;
    switch (this.tipoCedulaProcesar) {
      case TipoCedulaProcesar.CAPTURA_CEDULA:
        this.columns = [
          { key: 'nombre', label: 'Nombre', width: '20%' },
          { key: 'rfc', label: 'RFC', width: '15%' },
          { key: 'fechaEvaluacion', label: 'Fecha Evaluación', width: '12%' },
          { key: 'horaEvaluacion', label: 'Hora Evaluación', width: '12%' },
          { key: 'evaluador', label: 'Evaluador', width: '15%' },
          { key: 'estatus', label: 'Estatus', width: '12%' },
          { key: 'acciones', label: 'Acciones', width: '14%' }
        ];
        break;

      case TipoCedulaProcesar.CEDULA_REVISION:
        this.columns = [
          { key: 'nombre', label: 'Nombre', width: '18%' },
          { key: 'rfc', label: 'RFC', width: '15%' },
          { key: 'fechaEvaluacion', label: 'Fecha Evaluación', width: '12%' },
          { key: 'horaEvaluacion', label: 'Hora Evaluación', width: '12%' },
          { key: 'evaluador', label: 'Evaluador', width: '15%' },
          { key: 'revisor', label: 'Revisor', width: '14%' },
          { key: 'acciones', label: 'Acciones', width: '14%' }
        ];
        break;

      case TipoCedulaProcesar.CEDULA_SUPERVISION:
        this.columns = [
          { key: 'nombre', label: 'Nombre', width: '25%' },
          { key: 'rfc', label: 'RFC', width: '20%' },
          { key: 'fechaEvaluacion', label: 'Fecha Evaluación', width: '15%' },
          { key: 'horaEvaluacion', label: 'Hora Evaluación', width: '15%' },
          { key: 'autorizador', label: 'Autorizador', width: '15%' },
          { key: 'acciones', label: 'Acciones', width: '10%' }
        ];
        break;

      default:
        this.columns = [];
    }
  }

  public doBuscar() {
    // Implementar la lógica de búsqueda aquí
    console.log('Buscar con filtros:', {
      nombre: this.filtroNombre,
      rfc: this.filtroRFC,
      fechaEvaluacion: this.filtroFechaEvaluacion,
      tipoCedula: this.tipoCedulaProcesar
    });
    
    // Aplicar los filtros al presionar buscar
    this.aplicarFiltros();
    
    // Resetear a la primera página después de filtrar
    this.page = 1;
  }

  // Método para aplicar filtros a los datos
  public aplicarFiltros(): void {
    this.lstPruebasEvaluacionFiltradas = this.lstPruebasEvaluacion.filter(evaluacion => {
      const nombreCompleto = `${evaluacion.nombre} ${evaluacion.apellidoPaterno} ${evaluacion.apellidoMaterno}`.toLowerCase();
      // Filtro por nombre (búsqueda parcial, insensible a mayúsculas)
      const coincideNombre = !this.filtroNombre || nombreCompleto.includes(this.filtroNombre.toLowerCase());
      // Filtro por RFC (búsqueda parcial, insensible a mayúsculas)
      const coincideRFC = !this.filtroRFC || evaluacion.rfc.toLowerCase().includes(this.filtroRFC.toLowerCase());
      // Formatear la fecha de evaluación para comparación
      const filtroFechaEvaluacion = evaluacion.fechaEvaluacion ? dayjs(evaluacion.fechaEvaluacion).format('DD/MM/YYYY') : '';
      // Filtro por fecha de evaluación (coincidencia exacta)
      const coincideFecha = (this.filtroFechaEvaluacion === null || filtroFechaEvaluacion === dayjs(this.filtroFechaEvaluacion).format('DD/MM/YYYY'));
      return coincideNombre && coincideRFC && coincideFecha;
    });
  }

  // Método para limpiar filtros
  public limpiarFiltros(): void {
    this.filtroNombre = '';
    this.filtroRFC = '';
    this.filtroFechaEvaluacion = null;
    this.aplicarFiltros();
    this.page = 1;
  }

  // Método para verificar si una columna existe
  public hasColumn(columnKey: string): boolean {
    return this.columns.some(column => column.key === columnKey);
  }

  // Método para tracking en ngFor
  public trackById(index: number, item: any): any {
    return item.id || index;
  }

  // Métodos de acciones específicas
  public evaluar(evaluacion: any): void {
    console.debug('Evaluar:', evaluacion);
    let tipoCedulaProcesar: TipoCedulaProcesar;
    if (evaluacion && evaluacion.estatusCedula == 'CAPTURA') {
      tipoCedulaProcesar = TipoCedulaProcesar.CAPTURA_CEDULA;
    } else {
      tipoCedulaProcesar = TipoCedulaProcesar.CEDULA_CORRECCION;
    }
    this.capturaCedulaService.setCedulaData({
      idSolicitudEvaluacion: evaluacion.idSolicitudEvaluacion,
      idCapturaCedula: evaluacion.idCapturaCedula,
      tipoCedulaProcesar: tipoCedulaProcesar,
      faseEvaluacion: this.datosEvaluacion?.faseEvaluacion ?? null
    });
    this.router.navigate(['/evaluacion/resultados/capturar-cedula']);
  }

  public revisar(evaluacion: any): void {
    console.debug('Revisar:', evaluacion);
    this.capturaCedulaService.setCedulaData({
      idSolicitudEvaluacion: evaluacion.idSolicitudEvaluacion,
      idCapturaCedula: evaluacion.idCapturaCedula,
      tipoCedulaProcesar: TipoCedulaProcesar.CEDULA_REVISION,
      faseEvaluacion: this.datosEvaluacion?.faseEvaluacion ?? null
    });
    this.router.navigate(['/evaluacion/resultados/capturar-cedula']);
  }

  public autorizar(evaluacion: any): void {
    console.debug('Autorizar:', evaluacion);
    this.capturaCedulaService.setCedulaData({
      idSolicitudEvaluacion: evaluacion.idSolicitudEvaluacion,
      idCapturaCedula: evaluacion.idCapturaCedula,
      tipoCedulaProcesar: TipoCedulaProcesar.CEDULA_SUPERVISION,
      faseEvaluacion: this.datosEvaluacion?.faseEvaluacion ?? null
    });
    this.router.navigate(['/evaluacion/resultados/capturar-cedula']);
  }

  public verDetalles(evaluacion: any): void {
    console.debug('Ver detalles:', evaluacion);
    // Implementar lógica para ver detalles
  }

}
