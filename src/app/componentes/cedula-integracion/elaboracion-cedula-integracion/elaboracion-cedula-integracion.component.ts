import { Component, DestroyRef, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { DatosEvaluadoComponent } from '../../commons/datos-evaluado/datos-evaluado.component';
import { EstatusIntegracionComponent } from './components/estatus-integracion/estatus-integracion.component';
import { CommonModule } from '@angular/common';
import { ResumenResultadoEvaluacionesComponent } from './components/resumen-resultado-evaluaciones/resumen-resultado-evaluaciones.component';
import { ConclusionesEvaluacionComponent } from './components/conclusiones-evaluacion/conclusiones-evaluacion.component';
import { ComponenteCommonIntegracionComponent } from './components/componente-common-integracion/componente-common-integracion.component';
import { CedulaIntegracionService } from '../service/cedula-integracion.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DataidIntegracionCedulaCommon } from '../models/cedula-integracion.model';
import { ResultadosIntegracionCedulaComponent } from './components/resultados-integracion-cedula/resultados-integracion-cedula.component';
import { BtnCapturaCedulaIntegracionComponent } from './components/btn-captura-cedula-integracion/btn-captura-cedula-integracion.component';
import { Router } from '@angular/router';
import { CorrecionCedulaIntegracionComponent } from './components/correcion-cedula-integracion/correcion-cedula-integracion.component';
import { DetalleCapturaInvestigacionComponent } from '../../investigacion/detalle-captura-investigacion/detalle-captura-investigacion.component';

@Component({
  selector: 'app-elaboracion-cedula-integracion',
  imports: [
    CommonModule,
    DatosEvaluadoComponent,
    EstatusIntegracionComponent,
    ResumenResultadoEvaluacionesComponent,
    ConclusionesEvaluacionComponent,
    ComponenteCommonIntegracionComponent,
    ResultadosIntegracionCedulaComponent,
    BtnCapturaCedulaIntegracionComponent,
    CorrecionCedulaIntegracionComponent,
    DetalleCapturaInvestigacionComponent
  ],
  templateUrl: './elaboracion-cedula-integracion.component.html',
  styleUrls: ['./elaboracion-cedula-integracion.component.css']
})
export class ElaboracionCedulaIntegracionComponent implements OnInit {

  // Destrucción del componente
  private readonly destroyRef = inject(DestroyRef);
  private cedulaIntegracionService = inject(CedulaIntegracionService);

  public dataidIntegracion: DataidIntegracionCedulaCommon | null = null;

  public activeTab: string = 'captura';
  public tabs = [
    {
      id: 'captura',
      label: 'Captura de Cédula',
      icon: 'bi-exclamation-triangle-fill'
    },
    {
      id: 'investigacion',
      label: 'Investigación',
      icon: 'bi-pencil-square'
    },
    {
      id: 'antecedentes',
      label: 'Antecedentes',
      icon: 'bi-search'
    }
  ];

  constructor(private router: Router) { }

  public setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  ngOnInit(): void {
      this.cedulaIntegracionService.dataidIntegracion$
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(item => this.dataidIntegracion = item);
  }

  // Navega de regreso a la lista de evaluaciones
  public onRegresa() {
    this.router.navigate(['/reporte-integral']);
  }

}
