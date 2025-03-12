import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TurnadoShareDataService } from './turnado/turnado.share.data.service';

@Component({
  selector: 'app-pruebas-evaluacion',
  imports: [RouterModule, CommonModule],
  templateUrl: './pruebas.component.html',
  styleUrl: './pruebas.component.css'
})
export class PruebasComponent {

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  public tipoPrueba: string | null = '';

  public tipoMenu = [
    { tipo:'turnar', titulo: 'Turnado', subtitulo: 'Módulo que permite turnar.', imagen: '/turnar.jpg' },
    { tipo:'evaluacion', titulo: 'Evaluación de Resultados', subtitulo: 'Módulo que permite realizar la evaluación de Resultados.', imagen: '/prueba-socioeconomica.jpg' },
    { tipo:'impresionCedulas', titulo: 'Impresión de Cedulas', subtitulo: 'Módulo que permite realizar la impresión de Cedulas.', imagen: '/impresionCedulas.jpg' },
  ];

  constructor(private turnadoShareDataService: TurnadoShareDataService) {
    this.route.paramMap.subscribe(params => {
      this.tipoPrueba = this.doParseTipoPrueba(params.get('tipoPrueba'));
      turnadoShareDataService.prueba = this.tipoPrueba;
    });
  }

  private doParseTipoPrueba(tipoPrueba: string | null): string {
    let prueba = '';
    if (tipoPrueba === 'psicotecnica') {
      prueba = 'Psicotécnica';
    }
    if (tipoPrueba === 'psicologica') {
      prueba = 'Psicológica';
    }
    if (tipoPrueba === 'socioeconomica') {
      prueba = 'Socioeconómica';
    }
    if (tipoPrueba === 'toxicologica') {
      prueba = 'Toxicológica';
    }
    if (tipoPrueba === 'medica') {
      prueba = 'Médica';
    }
    return prueba;
  }

  public doSend(evaluacion: any) {
    let path = `/evaluacion/turnado`;
    this.router.navigate([path]);
  }

}
