import { Component, DestroyRef, inject, Input, OnChanges, OnInit } from '@angular/core';
import { CedulaIntegracionService } from '../../../service/cedula-integracion.service';
import { FlujoVisual } from '../../../../evaluaciones/pruebas/evaluacion-resultados/models/flujos-captura-cedula.model';
import { CommonModule } from '@angular/common';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DataidIntegracionCedulaCommon } from '../../../models/cedula-integracion.model';

@Component({
  selector: 'app-estatus-integracion',
  imports: [
    CommonModule,
    NotificacionComponent
  ],
  templateUrl: './estatus-integracion.component.html',
  styleUrl: './estatus-integracion.component.css'
})
export class EstatusIntegracionComponent implements OnInit {

  private readonly destroyRef = inject(DestroyRef);
  private cedulaIntegracionService = inject(CedulaIntegracionService);
  public toastService: NotificacionService = inject(NotificacionService);
  public flujosVisuales: FlujoVisual[] = [];
  
  ngOnInit(): void {
    this.cedulaIntegracionService.dataidIntegracion$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(dataIntegracion => {
        if (dataIntegracion == null) {
          this.toastService.show('Información de integración no disponible', 'warning');
          return;
        }
        this.loadEstatusIntegracion(dataIntegracion);
      });
  }

  private loadEstatusIntegracion(dataIntegracion: DataidIntegracionCedulaCommon): void {
    const id = dataIntegracion?.idIntegracionCedula;
    if (id == null) {
      this.toastService.show('Id de integración no disponible', 'warning');
      return;
    }
    this.cedulaIntegracionService.getEstatusCedula(id)
      .subscribe({
        next: (estatus: string) => {
          this.doConfigurarFlujos(estatus);
        },
        error: (error) => {
          const msg = typeof error === 'string' ? error : (error?.message ?? JSON.stringify(error));
          this.toastService.show('Error al cargar el estatus de integración: ' + msg, 'error');
        }
      });
  }

  // configuración de flujos visuales según estatus
  private doConfigurarFlujos(estatusIntegracion: string): void {
    if (estatusIntegracion == 'PENDIENTE') {
      this.flujosVisuales = [
        { value: 'ELABORACION', label: 'Elaboración', estatus: 'PENDIENTE' },
        { value: 'REVISION', label: 'Revisión', estatus: 'PENDIENTE' },
        { value: 'AUTORIZACION', label: 'Autorización', estatus: 'PENDIENTE' },
        { value: 'VALIDACION', label: 'Validación', estatus: 'PENDIENTE' }
      ];
    }
    else if (estatusIntegracion == 'ELABORACION') {
      this.flujosVisuales = [
        { value: 'ELABORACION', label: 'Elaboración', estatus: 'ACTUAL' },
        { value: 'REVISION', label: 'Revisión', estatus: 'PENDIENTE' },
        { value: 'AUTORIZACION', label: 'Autorización', estatus: 'PENDIENTE' },
        { value: 'VALIDACION', label: 'Validación', estatus: 'PENDIENTE' }
      ];
    }
    else if (estatusIntegracion == 'REVISION') {
      this.flujosVisuales = [
        { value: 'ELABORACION', label: 'Elaboración', estatus: 'PROCESADA' },
        { value: 'REVISION', label: 'Revisión', estatus: 'ACTUAL' },
        { value: 'AUTORIZACION', label: 'Autorización', estatus: 'PENDIENTE' },
        { value: 'VALIDACION', label: 'Validación', estatus: 'PENDIENTE' }
      ];
    }
    else if (estatusIntegracion == 'AUTORIZACION') {
      this.flujosVisuales = [
        { value: 'ELABORACION', label: 'Elaboración', estatus: 'PROCESADA' },
        { value: 'REVISION', label: 'Revisión', estatus: 'PROCESADA' },
        { value: 'AUTORIZACION', label: 'Autorización', estatus: 'ACTUAL' },
        { value: 'VALIDACION', label: 'Validación', estatus: 'PENDIENTE' }
      ];
    }
    else if (estatusIntegracion == 'VALIDACION') {
      this.flujosVisuales = [
        { value: 'ELABORACION', label: 'Elaboración', estatus: 'PROCESADA' },
        { value: 'REVISION', label: 'Revisión', estatus: 'PROCESADA' },
        { value: 'AUTORIZACION', label: 'Autorización', estatus: 'PROCESADA' },
        { value: 'VALIDACION', label: 'Validación', estatus: 'ACTUAL' }
      ];
    }
    else if (estatusIntegracion == 'CONCLUIDA') {
      this.flujosVisuales = [
        { value: 'ELABORACION', label: 'Elaboración', estatus: 'PROCESADA' },
        { value: 'REVISION', label: 'Revisión', estatus: 'PROCESADA' },
        { value: 'AUTORIZACION', label: 'Autorización', estatus: 'PROCESADA' },
        { value: 'VALIDACION', label: 'Validación', estatus: 'PROCESADA' }
      ];
    }
  }


  // mapeo de clases CSS por estatus
  public estatusIntegracionClassMap: Record<string, string> = {
    PENDIENTE: 'bi-hourglass-split text-primary',
    ACTUAL: 'bi-check-circle-fill text-success',
    PROCESADA: 'bi-pin-angle-fill text-secondary'
  };

  public estatusIntegracionCellClassMap: Record<string, string> = {
    PENDIENTE: 'table-info',
    ACTUAL: 'table-success',
    PROCESADA: 'table-secondary'
  };


}
