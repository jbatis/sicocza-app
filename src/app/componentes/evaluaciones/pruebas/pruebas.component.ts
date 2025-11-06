import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TurnadoShareDataService } from './turnado/turnado.share.data.service';
import { FaseEvaluacionService } from '../service/fase-evaluacion.service';
import { EvaluacionResultadosService } from '../service/evaluacion-resultados.service';
import { TieneAccesoDirective } from '../../commons/directives/tiene-acceso.directive';
import { Subject, takeUntil } from 'rxjs';
import { IDatosEvaluacionResultados } from './evaluacion-resultados/models/evaluacion-resultados.model';
import { FaseEvaluacionEnum } from '../../commons/enums/fase-evaluacion.enum';

@Component({
  selector: 'app-pruebas-evaluacion',
  imports: [RouterModule, CommonModule, TieneAccesoDirective],
  templateUrl: './pruebas.component.html',
  styleUrl: './pruebas.component.css'
})
export class PruebasComponent implements OnInit, OnDestroy {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroy$ = new Subject<void>();

  public tipoPrueba: IDatosEvaluacionResultados | null = null;

  public tipoMenu = [
    { tipo:'turnar', titulo: 'Turnado', subtitulo: 'Módulo que permite turnar.', imagen: '/turnar.jpg' },
    { tipo:'evaluacion', titulo: 'Evaluación de Resultados', subtitulo: 'Módulo que permite realizar la evaluación de Resultados.', imagen: '/prueba-socioeconomica.jpg' },
    { tipo:'impresionCedulas', titulo: 'Impresión de Cedulas', subtitulo: 'Módulo que permite realizar la impresión de Cedulas.', imagen: '/impresionCedulas.jpg' },
    { tipo:'turnar-revision-evaluacion', titulo: 'Returnar a Revisión de Evaluación', subtitulo: 'Módulo que permite turnar a revisión de evaluación.', imagen: '/turnado-revision.jpg' },
    { tipo:'turnar-supervision-evaluacion', titulo: 'Returnar a Supervisión de Evaluación', subtitulo: 'Módulo que permite turnar a supervisión de evaluación.', imagen: '/turnado-supervision.jpg' },
  ];

    constructor(
      private evaluacionResultadosService: EvaluacionResultadosService,
      private turnadoShareDataService: TurnadoShareDataService,
      private faseEvaluacionService: FaseEvaluacionService) { }

  ngOnInit(): void {
    // Aquí puedes realizar cualquier inicialización adicional si es necesario
    this.route.paramMap
    .pipe(takeUntil(this.destroy$))
    .subscribe(params => {
      this.tipoPrueba = this.doParseTipoPrueba(params.get('tipoPrueba'));
      this.turnadoShareDataService.prueba = this.tipoPrueba.aliasPrueba;
      this.evaluacionResultadosService.setDatosEvaluacionResultados({
        idTipoPrueba: this.tipoPrueba.idTipoPrueba,
        aliasPrueba: this.tipoPrueba.aliasPrueba,
        faseEvaluacion: this.tipoPrueba.faseEvaluacion
      });
      this.turnadoShareDataService.idTipoPrueba = this.tipoPrueba.idTipoPrueba;
      this.faseEvaluacionService.doNotificaDistribucionPruebasTurnadas({
            pruebasEvaluacionAsignadas: [],
            pruebasEvaluacionPendientes: []
      })
    });
  } 

  /**
   * Método que permite parsear el tipo de prueba a un objeto con id y nombre.
   * NOTA: no modificar este método sin antes revisar los cambios en el backend.
   *       El backend espera un objeto con id y nombre de la prueba.
   *       Si se modifica este método, se debe modificar el backend para que
   *       reciba el nuevo objeto.
   * @param tipoPrueba Tipo de prueba a parsear.
   * @returns Objeto con id y nombre de la prueba.
   */
  private doParseTipoPrueba(tipoPrueba: string | null): IDatosEvaluacionResultados {
    let prueba: IDatosEvaluacionResultados = {
      idTipoPrueba: 0,
      aliasPrueba: '',
      faseEvaluacion: null as any
    }
    if (tipoPrueba === 'psicotecnica') {
      prueba.aliasPrueba = 'Psicotécnica';
      prueba.idTipoPrueba = 1;
      prueba.faseEvaluacion = FaseEvaluacionEnum.PSICOTECNICA;
    }
    if (tipoPrueba === 'psicologica') {
      prueba.aliasPrueba = 'Psicológica';
      prueba.idTipoPrueba = 2;
      prueba.faseEvaluacion = FaseEvaluacionEnum.PSICOLOGICA;
    }
    if (tipoPrueba === 'socioeconomica') {
      prueba.aliasPrueba = 'Socioeconómica';
      prueba.idTipoPrueba = 3;
      prueba.faseEvaluacion = FaseEvaluacionEnum.SOCIOECONOMICA;
    }
    if (tipoPrueba === 'toxicologica') {
      prueba.aliasPrueba = 'Toxicológica';
      prueba.idTipoPrueba = 4;
      prueba.faseEvaluacion = FaseEvaluacionEnum.TOXICOLOGICA;
    }
    if (tipoPrueba === 'medica') {
      prueba.aliasPrueba = 'Médica';
      prueba.idTipoPrueba = 5;
      prueba.faseEvaluacion = FaseEvaluacionEnum.MEDICA;
    }
    return prueba;
  }

  public doSend(menu: any) {
    if (menu.tipo === 'turnar') {
      let path = `/evaluacion/turnado`;
      this.router.navigate([path]);
    } else if (menu.tipo === 'evaluacion') {
      let path = `/evaluacion/resultados/`;
      this.router.navigate([path]);
    } else if (menu.tipo === 'impresionCedulas') {
      let path = ``;
      this.router.navigate([path]);
    } else if (menu.tipo === 'turnar-revision-evaluacion') {
      let path = `/evaluacion/turnado-revision-evaluacion`;
      this.router.navigate([path]);
    } else if (menu.tipo === 'turnar-supervision-evaluacion') {
      let path = `/evaluacion/turnado-supervision-evaluacion`;
      this.router.navigate([path]);
    }

  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
