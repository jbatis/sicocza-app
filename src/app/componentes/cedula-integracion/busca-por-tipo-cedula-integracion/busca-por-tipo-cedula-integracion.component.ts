import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { EstatusCedulaIntegracion } from '../models/cedula-integracion.model';

interface ColumnConfig {
  key: string;
  label: string;
  width?: string;
}

@Component({
  selector: 'app-busca-por-tipo-cedula-integracion',
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    NotificacionComponent,
  ],
  templateUrl: './busca-por-tipo-cedula-integracion.component.html',
  styleUrl: './busca-por-tipo-cedula-integracion.component.css'
})
export class BuscaPorTipoCedulaIntegracionComponent implements OnChanges {

  @Input({required: true}) 
  public tipoCedulaIntegracion: EstatusCedulaIntegracion | null = null;

  public EstatusCedulaIntegracion = EstatusCedulaIntegracion;

  // Filtros
  public filtroNombre: string = '';
  public filtroRFC: string = '';

  // info del paginado
  public lstPruebasEvaluacion: any[] = []; //(CapturaCedulaRecord | CapturaCedulaRevisorRecord | CapturaCedulaAutorizadorRecord)[] = [];
  public lstPruebasEvaluacionFiltradas: any[] = [];
  public page: number = 1;
  public pageSize: number = 100;

  // Configuración de columnas dinámicas
  public columns: ColumnConfig[] = [];

  
  constructor() { }

  public ngOnChanges() {
    this.configureColumns();
    this.doCargaListadoCapturaCedulaIntegracion();
    this.aplicarFiltros(); // Aplicar filtros iniciales
  }

  private doCargaListadoCapturaCedulaIntegracion() {
    // Lógica para cargar el listado de captura de cédula
  }

  // Método para aplicar filtros a los datos
  public aplicarFiltros(): void {
    this.lstPruebasEvaluacionFiltradas = this.lstPruebasEvaluacion.filter(evaluacion => {
      const nombreCompleto = `${evaluacion.nombre} ${evaluacion.apellidoPaterno} ${evaluacion.apellidoMaterno}`.toLowerCase();
      // Filtro por nombre (búsqueda parcial, insensible a mayúsculas)
      const coincideNombre = !this.filtroNombre || nombreCompleto.includes(this.filtroNombre.toLowerCase());
      // Filtro por RFC (búsqueda parcial, insensible a mayúsculas)
      const coincideRFC = !this.filtroRFC || evaluacion.rfc.toLowerCase().includes(this.filtroRFC.toLowerCase());
      return coincideNombre && coincideRFC;
    });
  }

  // Método para limpiar filtros
  public limpiarFiltros(): void {
    this.filtroNombre = '';
    this.filtroRFC = '';
    this.aplicarFiltros();
    this.page = 1;
  }

  // Método para tracking en ngFor
  public trackById(index: number, item: any): any {
    return item.id || index;
  }

  // Método para verificar si una columna existe
  public hasColumn(columnKey: string): boolean {
    return this.columns.some(column => column.key === columnKey);
  }

  public evaluar(evaluacion: any): void {
    // Lógica para evaluar la cédula
  }

  public autorizar(evaluacion: any): void {
    // Lógica para autorizar la cédula
  }

  public revisar(evaluacion: any): void {
    // Lógica para revisar la cédula
  }

  public validar(evaluacion: any): void {
    // Lógica para validar la cédula
  }

  // Configura las columnas según el tipo de cédula
  private configureColumns() {
    if (!this.tipoCedulaIntegracion) return;
    switch (this.tipoCedulaIntegracion) {
      case EstatusCedulaIntegracion.CEDULA_ELABORACION: // Elaboración
        this.columns = [
          { key: 'nombre', label: 'Nombre', width: '30%' },
          { key: 'rfc', label: 'RFC', width: '20%' },
          { key: 'fechaEvaluacion', label: 'Fecha Máxima de Evaluación', width: '15%' },
          { key: 'fechaCierre', label: 'Fecha Máxima de Cierre', width: '15%' },
          { key: 'estatus', label: 'Estatus', width: '10%' },
          { key: 'acciones', label: 'Acciones', width: '10%' }
        ];
        break;

      case EstatusCedulaIntegracion.CEDULA_REVISION: // Revisión
        this.columns = [
          { key: 'nombre', label: 'Nombre', width: '30%' },
          { key: 'rfc', label: 'RFC', width: '15%' },
          { key: 'fechaEvaluacion', label: 'Fecha Máxima de Evaluación', width: '10%' },
          { key: 'fechaCierre', label: 'Fecha Máxima de Cierre', width: '10%' },
          { key: 'integrador', label: 'Integrador', width: '25%' },
          { key: 'acciones', label: 'Acciones', width: '10%' }
        ];
        break;

      case EstatusCedulaIntegracion.CEDULA_AUTORIZACION: // Autorización
        this.columns = [
          { key: 'nombre', label: 'Nombre', width: '30%' },
          { key: 'rfc', label: 'RFC', width: '15%' },
          { key: 'fechaCierre', label: 'Fecha Máxima de Cierre', width: '10%' },
          { key: 'resultadoPropuesto', label: 'Resultado Propuesto', width: '10%' },
          { key: 'autorizador', label: 'Autorizador', width: '25%' },
          { key: 'acciones', label: 'Acciones', width: '10%' }
        ];
        break;

      case EstatusCedulaIntegracion.CEDULA_VALIDACION: // Validación
        this.columns = [
          { key: 'nombre', label: 'Nombre', width: '30%' },
          { key: 'rfc', label: 'RFC', width: '15%' },
          { key: 'fechaCierre', label: 'Fecha Máxima de Cierre', width: '10%' },
          { key: 'resultadoPropuesto', label: 'Resultado Propuesto', width: '10%' },
          { key: 'validador', label: 'Validador', width: '25%' },
          { key: 'acciones', label: 'Acciones', width: '10%' }
        ];
        break;

      default:
        this.columns = [];
    }
  }

}
