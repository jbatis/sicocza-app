import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TienePerfilDirective } from '../commons/directives/tiene-perfil.directive';

@Component({
  selector: 'app-evaluaciones',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    TienePerfilDirective
  ],
  templateUrl: './evaluaciones.component.html',
  styleUrls: ['./evaluaciones.component.css']
})
export class EvaluacionesComponent {

  evaluaciones = [
    { tipo:'psicotecnica', titulo: 'Psicotécnica', subtitulo: 'Evaluación de aptitudes y habilidades cognitivas.', imagen: '/prueba-psicotecnica.jpg', 
      roles:['AUTORIZADOR_EVALUACION_PSICOTECNICA', 'EVALUADOR_PSICOTECNICO', 'REVISOR_EVALUACION_PSICOTECNICA'] },
    { tipo:'psicologica', titulo: 'Psicológica', subtitulo: 'Evaluación de aspectos emocionales y conductuales.', imagen: '/prueba-psicologica.jpg', 
      roles:['AUTORIZADOR_EVALUACION_PSICOLOGICA', 'EVALUADOR_PSICOLOGICO', 'REVISOR_EVALUACION_PSICOLOGICA'] },
    { tipo:'socioeconomica', titulo: 'Socioeconómica', subtitulo: 'Análisis de la situación económica y social.', imagen: '/prueba-socioeconomica.jpg', 
      roles:['AUTORIZADOR_EVALUACION_SOCIOECONOMICA', 'EVALUADOR_SOCIOECONOMICO', 'REVISOR_EVALUACION_SOCIOECONOMICA'] },
    { tipo:'toxicologica', titulo: 'Toxicológica', subtitulo: 'Pruebas para detección de sustancias en el organismo.', imagen: '/prueba-toxicologica.jpg', 
      roles:['AUTORIZADOR_EVALUACION_TOXICOLOGICA', 'EVALUADOR_TOXICOLOGICO', 'REVISOR_EVALUACION_TOXICOLOGICA'] },
    { tipo:'medica', titulo: 'Médica', subtitulo: 'Evaluación de la condición de salud general.', imagen: '/prueba-medica.jpg', 
      roles:['AUTORIZADOR_EVALUACION_MEDICA', 'EVALUADOR_MEDICO', 'REVISOR_EVALUACION_MEDICA'] }
  ];

  constructor(private router: Router) { }

  public doSend(evaluacion: any) {
    let ruta = `evaluacion/prueba/${evaluacion.tipo}`;
    this.router.navigate([ruta]);
  }

}
