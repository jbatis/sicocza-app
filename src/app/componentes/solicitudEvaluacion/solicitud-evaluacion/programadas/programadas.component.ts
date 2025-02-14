import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tooltip } from 'bootstrap';
import { AsignarEvaluadoresComponent } from '../../modals/asignar-evaluadores/asignar-evaluadores.component';
import { Router } from '@angular/router';

interface Evaluacion {
  nombre: string;
  rfc: string;
  motivo: string;
  institucion: string;
  fechaInicial: string;
}

@Component({
  selector: 'app-programadas',
  imports: [CommonModule, FormsModule, AsignarEvaluadoresComponent],
  templateUrl: './programadas.component.html',
  styleUrl: './programadas.component.css'
})
export class ProgramadasComponent implements AfterViewInit {

  fechaInicial: string = '';
  fechaFinal: string = '';
  rfc:string = '';

  paginaActual = signal(1);
  
  elementosPorPagina = 10;
  evaluaciones: Evaluacion[] = [
    { nombre: 'Juan Pérez', rfc: 'JUPE900101XYZ', motivo: 'Promoción', institucion: 'Instituto A', fechaInicial: '2025-02-10' },
    { nombre: 'María Gómez', rfc: 'MAGO880202ABC', motivo: 'Ingreso', institucion: 'Instituto B', fechaInicial: '2025-02-11' }
  ];

  public mostrarModal = false;
  private datosFormulario: any = null;
  
  constructor(private router: Router) { }

  ngAfterViewInit(): void {
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach(tooltipEl => new Tooltip(tooltipEl));
  }

  get totalPaginas(): number {
    return Math.ceil(this.evaluaciones.length / this.elementosPorPagina);
  }

  get evaluacionesFiltradas(): Evaluacion[] {
    return this.evaluaciones
    .filter(e => this.rfc === '' || e.rfc == this.rfc)
      .filter(e => this.fechaInicial === '' || e.fechaInicial >= this.fechaInicial)
      .filter(e => this.fechaFinal === '' || e.fechaInicial <= this.fechaFinal)
      .slice((this.paginaActual() - 1) * this.elementosPorPagina, this.paginaActual() * this.elementosPorPagina);
  }
  
  getPaginas(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, i) => i + 1);
  }
  
  public abrirModal() {
    this.mostrarModal = true;
  }

  public cerrarModal() {
    this.mostrarModal = false;
  }

  recibirDatos(datos: any) {
    this.datosFormulario = datos;
    console.log('Datos recibidos del modal:', datos);
  }

  filtrar() {
    this.paginaActual.set(1);
  }
  
  cambiarPagina(pagina: number) {
    if (pagina >= 1 && pagina <= this.totalPaginas) {
      this.paginaActual.set(pagina);
    }
  }
  
  descargarTabla() {
    console.log('Descargando datos...');
  }

  public doSendReprogramar() {
    this.router.navigate(['/reprogramar/solicitud']);
  }

}
