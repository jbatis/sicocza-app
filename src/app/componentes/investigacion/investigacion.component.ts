import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TieneAccesoDirective } from '../commons/directives/tiene-acceso.directive';

@Component({
  selector: 'app-investigacion',
  imports: [CommonModule, FormsModule, RouterModule, TieneAccesoDirective],
  templateUrl: './investigacion.component.html',
  styleUrl: './investigacion.component.css'
})
export class InvestigacionComponent {

  public itemsInvestigaciones = [
    { tipo:'turnado', titulo: 'Turnado', subtitulo: 'Turnado para Investigación de Antecedentes.', imagen: '/turnado-investigacion.jpg' },
    { tipo:'captura', titulo: 'Captura', subtitulo: 'Captura Investigación de Antecedentes.', imagen: '/captura-investigacion.jpg' },
    { tipo:'impresion', titulo: 'Impresión', subtitulo: 'Impresión Investigación de Antecedentes.', imagen: '/impresion-investigacion.jpg' },
  ];

  constructor(private router: Router) { }
  
  public doSend(evaluacion: any) {
    if (evaluacion.tipo === 'captura') {
    let ruta = `investigacion-antecedentes/antecedentes-detail`;
    this.router.navigate([ruta]);
    } else if (evaluacion.tipo === 'turnado') {
    let ruta = `investigacion-antecedentes/turnado`;
    this.router.navigate([ruta]);
    } else if (evaluacion.tipo === 'impresion') {
      // Implementar lógica para impresión si es necesario
      console.debug('Impresión seleccionada');
    }

  }

}
