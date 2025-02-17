import { Component, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

interface Evaluacion {
  nombre: string;
  rfc: string;
  motivo: string;
  institucion: string;
  fechaInicial: string;
  evaluador: string;
}

@Component({
  selector: 'app-configurar-evaluacion-turnado',
  imports: [CommonModule, FormsModule],
  templateUrl: './configurar-evaluacion-turnado.component.html',
  styleUrl: './configurar-evaluacion-turnado.component.css'
})
export class ConfigurarEvaluacionTurnadoComponent {

  public evaluacion: string | null = null;

  public fechaInicial: string = '';
  public fechaFinal: string = '';
  public rfc:string = '';

  public paginaActual = signal(1);
  
  public elementosPorPagina = 10;
  public evaluadores = ['Evaluador Núm. 1', 'Evaluador Núm. 2', 'Evaluador Núm. 3', 'Evaluador Núm. 4'];

  evaluaciones: Evaluacion[] = [
    { nombre: 'Juan Pérez', rfc: 'JUPE900101XYZ', motivo: 'Promoción', institucion: 'Instituto A', fechaInicial: '2025-02-10', evaluador: '' },
    { nombre: 'María Gómez', rfc: 'MAGO880202ABC', motivo: 'Ingreso', institucion: 'Instituto B', fechaInicial: '2025-02-11', evaluador: '' }
  ];

  public mostrarModal = false;
  private datosFormulario: any = null;
  
  constructor(private route: ActivatedRoute, private location: Location) {
    this.route.queryParams.subscribe(params => {
      this.evaluacion = params['evaluacion'] ? JSON.parse(params['evaluacion']) : null;
    });
  }

  get evaluacionesFiltradas(): Evaluacion[] {
    return this.evaluaciones
    .filter(e => this.rfc === '' || e.rfc == this.rfc)
      .filter(e => this.fechaInicial === '' || e.fechaInicial >= this.fechaInicial)
      .filter(e => this.fechaFinal === '' || e.fechaInicial <= this.fechaFinal)
      .slice((this.paginaActual() - 1) * this.elementosPorPagina, this.paginaActual() * this.elementosPorPagina);
  }

  get totalPaginas(): number {
    return Math.ceil(this.evaluaciones.length / this.elementosPorPagina);
  }

  getPaginas(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, i) => i + 1);
  }

  cambiarPagina(pagina: number) {
    if (pagina >= 1 && pagina <= this.totalPaginas) {
      this.paginaActual.set(pagina);
    }
  }
  
  public abrirModal() {
    this.mostrarModal = true;
  }

  public cerrarModal() {
    this.mostrarModal = false;
  }

  public recibirDatos(datos: any) {
    this.datosFormulario = datos;
    console.log('Datos recibidos del modal:', datos);
  }

  descargarTabla() {
    console.log('Descargando datos...');
  }

  public regresar() {
    this.location.back();
  }

}
