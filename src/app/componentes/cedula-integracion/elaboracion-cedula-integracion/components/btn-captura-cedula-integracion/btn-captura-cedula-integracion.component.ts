import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output, ViewChild } from '@angular/core';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { ConfirmacionComponent } from '../../../../commons/confirmacion/confirmacion.component';
import { CedulaIntegracionService } from '../../../service/cedula-integracion.service';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { FlujoCapturaCedulaIntegracion } from '../../../models/cedula-integracion.model';
import { timer } from 'rxjs';

@Component({
  selector: 'app-btn-captura-cedula-integracion',
  imports: [
    CommonModule, 
    NotificacionComponent,
    ConfirmacionComponent
  ],
  templateUrl: './btn-captura-cedula-integracion.component.html',
  styleUrl: './btn-captura-cedula-integracion.component.css'
})
export class BtnCapturaCedulaIntegracionComponent implements OnChanges {

  private cedulaIntegracionService = inject(CedulaIntegracionService);
  public toastService: NotificacionService = inject(NotificacionService);

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  @Input({ required: true }) 
  public idIntegracionCedula!: number | null;

  public acciones: FlujoCapturaCedulaIntegracion[] = [];

  @Output()
  public emitRegresaEvent: EventEmitter<void> = new EventEmitter<void>();

  ngOnChanges(): void {
    this.loadEstatusIntegracion();
  }

  /* Enviar acción */
  async doSendAccion(accion: FlujoCapturaCedulaIntegracion) {
    const confirmed = await this.confirmDialog.confirm(`¿Estás seguro que desea enviar a ${accion.destino.label} para la cédula de integración actual?`);
    if (confirmed) {
      this.cedulaIntegracionService.updateEstatusIntegracionCedula(this.idIntegracionCedula || 0, accion.destino.value)
        .subscribe({
          next: (response) => {
            if (response && response.body) {
              var estatusActual = response.body;
              if (estatusActual.estatus == 'FALLIDO') {
                this.toastService.show(estatusActual.mensaje, 'warning');
              }
              else if (estatusActual.estatus == 'EXITO') {
                this.toastService.show(estatusActual.mensaje, 'success');
                timer(1000).subscribe(() => {
                  this.onRegresar();
                });
              }
              else if (estatusActual.estatus == 'ERROR') {
                this.toastService.show(estatusActual.mensaje, 'error');
              }
            }
          },
          error: (error) => {
            console.error('Error al actualizar el estatus de integración:', error);
            this.toastService.show('Error al actualizar el estatus de integración', 'error');
          }
        });
    }
  }

  public onRegresar(): void {
      this.emitRegresaEvent.emit();
  }

  private loadEstatusIntegracion(): void {
    if (!this.idIntegracionCedula) {
      console.error('ID de integración de cédula no proporcionado.');
      return;
    }
    this.acciones = [];
    this.cedulaIntegracionService.getEstatusCedula(this.idIntegracionCedula)
      .subscribe({
        next: (estatus: string) => {
          this.acciones = this.cedulaIntegracionService.getFlujoAcciones(estatus);
        },
        error: (error) => {
          this.toastService.show('Error al cargar el estatus de integración:', error);
        }
      });
  }

}
