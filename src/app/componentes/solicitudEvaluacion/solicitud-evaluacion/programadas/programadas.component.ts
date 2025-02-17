import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';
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
  imports: [CommonModule, FormsModule],
  templateUrl: './programadas.component.html',
  styleUrl: './programadas.component.css'
})
export class ProgramadasComponent implements AfterViewInit, OnDestroy {

  private tooltips: Tooltip[] = [];

  public fechaInicial: string = '';
  public fechaFinal: string = '';
  public rfc:string = '';

  paginaActual = signal(1);
  
  elementosPorPagina = 10;
  evaluaciones: Evaluacion[] = [
    { nombre: 'Juan Pérez', rfc: 'JUPE900101XYZ', motivo: 'Promoción', institucion: 'Instituto A', fechaInicial: '2025-02-10' },
    { nombre: 'María Gómez', rfc: 'MAGO880202ABC', motivo: 'Ingreso', institucion: 'Instituto B', fechaInicial: '2025-02-11' }
  ];

  constructor(private router: Router) { }

  public ngAfterViewInit(): void {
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

  public ngOnDestroy(): void {
    // Destruir los tooltips para que desaparezcan
    this.tooltips.forEach(tooltip => tooltip.dispose());
    this.tooltips = [];
    console.info('Cerrando....')
  }

}
