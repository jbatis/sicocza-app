import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, RouterOutlet } from '@angular/router';
import { TieneAccesoDirective } from '../../../commons/directives/tiene-acceso.directive';
import { CommonModule } from '@angular/common';
import { AUTORIZACION, CedulaIntegracionService, INTEGRACION, Origen, REVISION, VALIDACION } from '../../service/cedula-integracion.service';
import { filter, Subject, takeUntil } from 'rxjs';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-tunador-integrador-cedula',
  imports: [
    CommonModule,
    RouterOutlet, 
    RouterModule, 
    TieneAccesoDirective,
    NotificacionComponent
  ],
  templateUrl: './tunador-integrador-cedula.component.html',
  styleUrl: './tunador-integrador-cedula.component.css',
  standalone: true
})
export class TunadorIntegradorCedulaComponent implements OnInit {

  private destroy$ = new Subject<void>();
  private route = inject(ActivatedRoute);
  // Visor de notificaciones
  public toastService = inject(NotificacionService);

  public origen!: Origen;

  public numtTareasPorTurnar: number = 0;
  public numtTareasTurnadas: number = 0;

  // Servicio de datos
  public cedulaIntegracionService = inject(CedulaIntegracionService);
  private readonly destroyRef = inject(DestroyRef);


  ngOnInit() {
    this.origen = (this.route.snapshot.paramMap.get('origen') as Origen) ?? null;
    this.actualizarValores();

    this.cedulaIntegracionService.cambioCifras$
      .pipe(
        filter(Boolean),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => this.actualizarValores());
  }

  public actualizarValores(): void {
    if (this.origen === INTEGRACION) {
      this.cedulaIntegracionService.getResumen(null)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: rows => {
            if (!rows) {
              this.toastService.show('No se encontró información', 'warning');
              return;
            }
            const evaluaciones = rows ?? [];
            const tareasPendientes = evaluaciones.filter(item => item.elaboracionCedula?.value == null);
            const tareasAsignadas = evaluaciones.filter(item => item.elaboracionCedula?.value != null);
            this.numtTareasPorTurnar = tareasPendientes.length;
            this.numtTareasTurnadas = tareasAsignadas.length;
            this.cedulaIntegracionService.doNotificaDistribucionPruebasTurnadas({
              pruebasEvaluacionPendientes: tareasPendientes,
              pruebasEvaluacionAsignadas: tareasAsignadas
            });
          },
          error: err => {
            console.error(err);
            this.toastService.show('No se logró cargar la información', 'error');
          },
        });
    } else {
      this.cedulaIntegracionService.getResumen(false)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: rows => {
            if (!rows) {
              this.toastService.show('No se encontró información', 'warning');
              return;
            }
            const evaluaciones = rows ?? [];
            // Solo cuentan las tareas que ya han sido turnadas
            //  para no duplicar el conteo con el turnador de integración
            //  que ya las contó.
            this.numtTareasPorTurnar = 0;
            if (this.origen === REVISION) {
              const tareasAsignadas = evaluaciones.filter(item => item.revisorCedula?.value != null);
              this.numtTareasTurnadas = tareasAsignadas.length;
              this.cedulaIntegracionService.doNotificaDistribucionPruebasTurnadas({
                pruebasEvaluacionAsignadas: tareasAsignadas
              });
              return;
            }
            if (this.origen === AUTORIZACION) {
              const tareasAsignadas = evaluaciones.filter(item => item.autorizadorCedula?.value != null);
              this.numtTareasTurnadas = tareasAsignadas.length;
              this.cedulaIntegracionService.doNotificaDistribucionPruebasTurnadas({
                pruebasEvaluacionAsignadas: tareasAsignadas
              });
              return;
            }
            if (this.origen === VALIDACION) {
              const tareasAsignadas = evaluaciones.filter(item => item.validadorCedula?.value != null);
              this.numtTareasTurnadas = tareasAsignadas.length;
              this.cedulaIntegracionService.doNotificaDistribucionPruebasTurnadas({
                pruebasEvaluacionAsignadas: tareasAsignadas
              });
              return;
            }
          },
          error: err => {
            console.error(err);
            this.toastService.show('No se logró cargar la información', 'error');
          },
        });
    }
  }

  readonly componentePorOrigen: Record<Origen, string> = {
    integracion:  'TURNADO_INTEGRACION',
    revision:     'TURNADO_REVISION_INTEGRACION',
    autorizacion: 'TURNADO_SUPERVISION_INTEGRACION',
    validacion:   'TURNADO_VALIDACION_INTEGRACION',
  };

  onActivate(child: any) {
    if (!this.origen) {
      // redireccionar a error o página no encontrada
      return;
    }
    if (child && typeof child.setOrigen === 'function') {
      child.setOrigen(this.origen);
    }
  }

}
