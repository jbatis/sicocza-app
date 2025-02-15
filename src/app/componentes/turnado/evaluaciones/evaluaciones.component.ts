import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-evaluaciones',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './evaluaciones.component.html',
  styleUrl: './evaluaciones.component.css'
})
export class EvaluacionesComponent {

  evaluaciones = [
    { tipo:'psicotecnica', titulo: 'Psicotécnica', subtitulo: 'Evaluación de aptitudes y habilidades cognitivas.', imagen: '/prueba-psicotecnica.jpg' },
    { tipo:'psicologica', titulo: 'Psicológica', subtitulo: 'Evaluación de aspectos emocionales y conductuales.', imagen: '/prueba-psicologica.jpg' },
    { tipo:'socioeconomica', titulo: 'Socioeconómica', subtitulo: 'Análisis de la situación económica y social.', imagen: '/prueba-socioeconomica.jpg' },
    { tipo:'toxicologica', titulo: 'Toxicológica', subtitulo: 'Pruebas para detección de sustancias en el organismo.', imagen: '/prueba-toxicologica.jpg' },
    { tipo:'medica', titulo: 'Médica', subtitulo: 'Evaluación de la condición de salud general.', imagen: '/prueba-medica.jpg' }
  ];

  constructor(private router: Router) { }

  public doSend(evaluacion: any) {
    this.router.navigate(['/turnado/evaluaciones/configurar'], { 
      queryParams: { evaluacion: JSON.stringify(evaluacion.tipo) }
  });
  }

}
