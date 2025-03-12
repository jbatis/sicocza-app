import { Component } from '@angular/core';
import { AsignarEvaluadorComponent } from '../modals/asignar-evaluador/asignar-evaluador.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TurnadoShareDataService } from '../turnado.share.data.service';

export interface Evaluacion {
  nombre: string;
  rfc: string;
  fechaEvaluacion: string;
  horaEvaluacion: string;
  puesto: string;
  evaluador?: string;
}

export const EVALUACIONES_EXAMPLE: Evaluacion[] = [
  { nombre: 'Juan Pérez', rfc: 'JUPE900101ABC', fechaEvaluacion: '2024-02-10', horaEvaluacion: '10:00 AM', puesto: 'Analista de Datos', evaluador: 'Evaluador Núm. 1' },
  { nombre: 'María López', rfc: 'MALO920202DEF', fechaEvaluacion: '2024-02-11', horaEvaluacion: '11:00 AM', puesto: 'Desarrollador Frontend', evaluador: 'Evaluador Núm. 2' },
  { nombre: 'Carlos Ramírez', rfc: 'CARA930303GHI', fechaEvaluacion: '2024-02-12', horaEvaluacion: '12:00 PM', puesto: 'Gerente de Proyectos', evaluador: 'Evaluador Núm. 3' },
  { nombre: 'Ana Torres', rfc: 'ANTO940404JKL', fechaEvaluacion: '2024-02-13', horaEvaluacion: '01:00 PM', puesto: 'Diseñador UX', evaluador: 'Evaluador Núm. 4' },
  { nombre: 'Luis Fernández', rfc: 'LUFE950505MNO', fechaEvaluacion: '2024-02-14', horaEvaluacion: '02:00 PM', puesto: 'Ingeniero de Software', evaluador: 'Evaluador Núm. 1' },
  { nombre: 'Gabriela Soto', rfc: 'GASO960606PQR', fechaEvaluacion: '2024-02-15', horaEvaluacion: '03:00 PM', puesto: 'Scrum Master', evaluador: 'Evaluador Núm. 2' },
  { nombre: 'Pedro Herrera', rfc: 'PEHE970707STU', fechaEvaluacion: '2024-02-16', horaEvaluacion: '04:00 PM', puesto: 'QA Tester', evaluador: 'Evaluador Núm. 3' },
  { nombre: 'Verónica Castro', rfc: 'VECA980808VWX', fechaEvaluacion: '2024-02-17', horaEvaluacion: '05:00 PM', puesto: 'Especialista en Seguridad', evaluador: 'Evaluador Núm. 4' },
  { nombre: 'Héctor Gómez', rfc: 'HEGO990909YZA', fechaEvaluacion: '2024-02-18', horaEvaluacion: '06:00 PM', puesto: 'Administrador de Base de Datos', evaluador: 'Evaluador Núm. 1' },
  { nombre: 'Patricia Medina', rfc: 'PAME000101BCD', fechaEvaluacion: '2024-02-19', horaEvaluacion: '07:00 PM', puesto: 'Arquitecto de Software', evaluador: 'Evaluador Núm. 2' },
  { nombre: 'Roberto Núñez', rfc: 'RONU010202EFG', fechaEvaluacion: '2024-02-20', horaEvaluacion: '08:00 AM', puesto: 'Analista de Negocios', evaluador: 'Evaluador Núm. 3' },
  { nombre: 'Carmen Díaz', rfc: 'CADI020303HIJ', fechaEvaluacion: '2024-02-21', horaEvaluacion: '09:00 AM', puesto: 'Ingeniero DevOps', evaluador: 'Evaluador Núm. 4' }
];


@Component({
  selector: 'app-re-turnar',
  imports: [CommonModule, FormsModule, NgxPaginationModule, AsignarEvaluadorComponent],
  templateUrl: './re-turnar.component.html',
  styleUrl: './re-turnar.component.css'
})
export class ReTurnarComponent {

  // Filtros
  public filtroRFC = '';
  public filtroNombre = '';
  public filtroFechaEvaluacion = '';
  public mostrarModal = false;

  public evaluacionesFiltradas: Evaluacion[] = EVALUACIONES_EXAMPLE;
  public page: number = 1;
  public pageSize: number = 10;

  public evaluacion: string | null = '';

  constructor(private turnadoShareDataService: TurnadoShareDataService) {
    this.evaluacion = turnadoShareDataService.prueba 
  }

  public exportarExcel() {
    console.log('Exportar a Excel');
  }

  public doAsignaEvaluador() {
    console.log('Asignar Evaluador');
    this.abrirModal();
  }


  public abrirModal() {
    this.mostrarModal = true;
  }

  public cerrarModal() {
    this.mostrarModal = false;
  }

  public recibirDatos(datos: any) {
    //this.datosFormulario = datos;
    console.log('Datos recibidos del modal:', datos);
  }

}
