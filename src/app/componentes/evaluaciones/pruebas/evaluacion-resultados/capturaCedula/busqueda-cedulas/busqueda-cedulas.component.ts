import { Component, Input, OnChanges } from '@angular/core';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { TipoCedulaProcesar } from '../../models/evaluacion-resultados.model';
import { Router } from '@angular/router';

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
    NotificacionComponent],
  templateUrl: './busqueda-cedulas.component.html',
  styleUrl: './busqueda-cedulas.component.css'
})
export class BusquedaCedulasComponent implements OnChanges{

  @Input({required: true}) 
  public tipoCedulaProcesar: TipoCedulaProcesar | null = null;

  // Filtros
  public filtroNombre: string = '';
  public filtroRFC: string = '';
  public filtroFechaEvaluacion: string | Date | null = null;

  // Configuración de columnas dinámicas
  public columns: ColumnConfig[] = [];

  // Enum para facilitar el acceso en el template
  public TipoCedulaProcesar = TipoCedulaProcesar;

  // Datos de ejemplo y paginación
  public lstPruebasEvaluacion: any[] = [];
  public lstPruebasEvaluacionFiltradas: any[] = [];
  public pageSize: number = 5;
  public page: number = 1;

  public constructor(private router: Router) {
    
  }

  public ngOnChanges() {
    console.log('Cambios detectados en BusquedaCedulasComponent');
    this.configureColumns();
    this.loadSampleData(); // Cargar datos de ejemplo para demostración
    this.aplicarFiltros(); // Aplicar filtros iniciales
  }

  private configureColumns() {
    console.log('Configurando columnas para tipo de cédula:', this.tipoCedulaProcesar);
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

  private loadSampleData() {
    // Datos de ejemplo para demostrar el funcionamiento
    this.lstPruebasEvaluacion = [
      {
        id: 1,
        nombreCompleto: 'Juan Pérez García',
        rfc: 'PEGJ850101ABC',
        fechaEvaluacion: '2025-07-25',
        horarioEvaluacion: '09:00',
        evaluador: 'Dr. María López',
        estatus: 'Pendiente',
        revisor: 'Lic. Carlos Ruiz',
        autorizador: 'Dir. Ana Sánchez'
      },
      {
        id: 2,
        nombreCompleto: 'María González Fernández',
        rfc: 'GOFM900215XYZ',
        fechaEvaluacion: '2025-07-25',
        horarioEvaluacion: '10:30',
        evaluador: 'Psic. Roberto Torres',
        estatus: 'En proceso',
        revisor: 'Lic. Laura Méndez',
        autorizador: 'Dir. José Ramírez'
      },
      {
        id: 3,
        nombreCompleto: 'Carlos Rodríguez Morales',
        rfc: 'ROMC780812DEF',
        fechaEvaluacion: '2025-07-26',
        horarioEvaluacion: '14:00',
        evaluador: 'Dr. Patricia Vega',
        estatus: 'Completado',
        revisor: 'Lic. Fernando Castro',
        autorizador: 'Dir. Carmen Luna'
      },
      {
        id: 4,
        nombreCompleto: 'Ana Martínez Silva',
        rfc: 'MASA920315HIJ',
        fechaEvaluacion: '2025-07-27',
        horarioEvaluacion: '11:15',
        evaluador: 'Dr. Luis Hernández',
        estatus: 'Pendiente',
        revisor: 'Lic. Rosa Jiménez',
        autorizador: 'Dir. Miguel Torres'
      },
      {
        id: 5,
        nombreCompleto: 'Pedro López Gutiérrez',
        rfc: 'LOGP870525KLM',
        fechaEvaluacion: '2025-07-28',
        horarioEvaluacion: '15:45',
        evaluador: 'Psic. Carmen Vásquez',
        estatus: 'En proceso',
        revisor: 'Lic. Andrés Morales',
        autorizador: 'Dir. Silvia Ramos'
      },
      {
        id: 6,
        nombreCompleto: 'Sofía Hernández Ramos',
        rfc: 'HERS931110NOP',
        fechaEvaluacion: '2025-07-29',
        horarioEvaluacion: '08:30',
        evaluador: 'Dr. Eduardo Flores',
        estatus: 'Completado',
        revisor: 'Lic. Isabel García',
        autorizador: 'Dir. Ricardo Peña'
      },
      {
        id: 7,
        nombreCompleto: 'Roberto Sánchez Cruz',
        rfc: 'SACR880405QRS',
        fechaEvaluacion: '2025-07-30',
        horarioEvaluacion: '13:20',
        evaluador: 'Psic. Monica Díaz',
        estatus: 'Pendiente',
        revisor: 'Lic. Daniel Vargas',
        autorizador: 'Dir. Elena Castillo'
      },
      {
        id: 8,
        nombreCompleto: 'Laura Fernández Mendoza',
        rfc: 'FEML850725TUV',
        fechaEvaluacion: '2025-07-31',
        horarioEvaluacion: '16:00',
        evaluador: 'Dr. Alejandro Ruiz',
        estatus: 'En proceso',
        revisor: 'Lic. Patricia León',
        autorizador: 'Dir. Gabriel Herrera'
      },
      {
        id: 9,
        nombreCompleto: 'Miguel Torres Aguilar',
        rfc: 'TOAM901230WXY',
        fechaEvaluacion: '2025-08-01',
        horarioEvaluacion: '09:45',
        evaluador: 'Psic. Verónica Soto',
        estatus: 'Completado',
        revisor: 'Lic. Jorge Medina',
        autorizador: 'Dir. Claudia Espinoza'
      },
      {
        id: 10,
        nombreCompleto: 'Gabriela Morales Vega',
        rfc: 'MOVG860618ZAB',
        fechaEvaluacion: '2025-08-02',
        horarioEvaluacion: '12:10',
        evaluador: 'Dr. Francisco Romero',
        estatus: 'Pendiente',
        revisor: 'Lic. Adriana Campos',
        autorizador: 'Dir. Héctor Delgado'
      },
      {
        id: 11,
        nombreCompleto: 'Diego Castro Reyes',
        rfc: 'CARD940820CDE',
        fechaEvaluacion: '2025-08-03',
        horarioEvaluacion: '14:30',
        evaluador: 'Psic. Leticia Navarro',
        estatus: 'En proceso',
        revisor: 'Lic. Sergio Ortega',
        autorizador: 'Dir. Mariana Salinas'
      },
      {
        id: 12,
        nombreCompleto: 'Valeria Jiménez Paredes',
        rfc: 'JIPV891205FGH',
        fechaEvaluacion: '2025-08-04',
        horarioEvaluacion: '10:00',
        evaluador: 'Dr. Raúl Guerrero',
        estatus: 'Completado',
        revisor: 'Lic. Mónica Sandoval',
        autorizador: 'Dir. Arturo Mendoza'
      }
    ];
    
    // Inicializar los datos filtrados con todos los datos
    this.lstPruebasEvaluacionFiltradas = [...this.lstPruebasEvaluacion];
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
      // Filtro por nombre (búsqueda parcial, insensible a mayúsculas)
      const coincideNombre = !this.filtroNombre || 
        evaluacion.nombreCompleto.toLowerCase().includes(this.filtroNombre.toLowerCase());
      
      // Filtro por RFC (búsqueda parcial, insensible a mayúsculas)
      const coincideRFC = !this.filtroRFC || 
        evaluacion.rfc.toLowerCase().includes(this.filtroRFC.toLowerCase());
      
      // Filtro por fecha de evaluación (coincidencia exacta)
      const coincideFecha = !this.filtroFechaEvaluacion || 
        evaluacion.fechaEvaluacion === this.formatearFecha(this.filtroFechaEvaluacion);
      
      return coincideNombre && coincideRFC && coincideFecha;
    });
    
    console.log(`Filtros aplicados: ${this.lstPruebasEvaluacion.length} total, ${this.lstPruebasEvaluacionFiltradas.length} filtrados`);
  }

  // Método auxiliar para formatear fecha
  private formatearFecha(fecha: Date | string): string {
    if (!fecha) return '';
    
    // Si ya es string (como viene del input type="date"), lo devolvemos directamente
    if (typeof fecha === 'string') {
      return fecha;
    }
    
    // Si es un objeto Date, lo formateamos
    const year = fecha.getFullYear();
    const month = String(fecha.getMonth() + 1).padStart(2, '0');
    const day = String(fecha.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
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
    console.log('Evaluar:', evaluacion);
    this.router.navigate(['/evaluacion/resultados/capturar-cedula']);

    // Implementar lógica de evaluación
  }

  public revisar(evaluacion: any): void {
    console.log('Revisar:', evaluacion);
    // Implementar lógica de revisión
  }

  public autorizar(evaluacion: any): void {
    console.log('Autorizar:', evaluacion);
    // Implementar lógica de autorización
  }

  public verDetalles(evaluacion: any): void {
    console.log('Ver detalles:', evaluacion);
    // Implementar lógica para ver detalles
  }

}
