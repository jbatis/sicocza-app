import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Evaluacion {
  nombre: string;
  rfc: string;
  motivo: string;
  institucion: string;
  fechaInicial: string;
}

@Component({
  selector: 'app-reprogramar-solicitudes',
  imports: [CommonModule, FormsModule],
  templateUrl: './reprogramar-solicitudes.component.html',
  styleUrl: './reprogramar-solicitudes.component.css'
})
export class ReprogramarSolicitudesComponent {
  
  public fechaInicial: string = '';
  public fechaFinal: string = '';
  public rfc:string = '';

  public paginaActual = signal(1);
  public elementosPorPagina = 10;

  constructor(private router: Router) { }

  public evaluaciones: Evaluacion[] = [
    { nombre: 'Juan Pérez', rfc: 'JUPE900101XYZ', motivo: 'Promoción', institucion: 'Instituto A', fechaInicial: '2025-02-10' },
    { nombre: 'María Gómez', rfc: 'MAGO880202ABC', motivo: 'Ingreso', institucion: 'Instituto B', fechaInicial: '2025-02-11' }
  ];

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

  public abrirModal() {
    
  }

  public getPaginas(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, i) => i + 1);
  }

  public cambiarPagina(pagina: number) {
    if (pagina >= 1 && pagina <= this.totalPaginas) {
      this.paginaActual.set(pagina);
    }
  }

  public doSendReprogramar() {
    this.router.navigate(['/reprogramar/solicitud']);
  }

}
