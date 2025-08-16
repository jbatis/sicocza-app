import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild } from '@angular/core';
import { CedulaData, IDatosEvaluacionResultados, TipoCedulaProcesar } from '../../models/evaluacion-resultados.model';
import { CapturaCedulaService } from '../../services/captura-cedula.service';
import { EstatusCedula, FlujoCapturaCedula } from '../../models/flujos-captura-cedula.model';
import { CommonModule } from '@angular/common';
import { Subject, take, takeUntil, timeout, timer } from 'rxjs';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { ConfirmacionComponent } from '../../../../../commons/confirmacion/confirmacion.component';

@Component({
  selector: 'app-btns-captura-cedula',
  imports: [
    CommonModule, 
    NotificacionComponent,
    ConfirmacionComponent
  ],
  templateUrl: './btns-captura-cedula.component.html'
})
export class BtnsCapturaCedulaComponent implements OnChanges, OnDestroy {

    @ViewChild('confirmDialog') 
    public confirmDialog!: ConfirmacionComponent;

    private destroy$ = new Subject<void>();

    @Input({ required: true }) 
    public cedulaData: CedulaData | null = null;

    @Input({ required: true }) 
    public datosEvaluacionResultados: IDatosEvaluacionResultados | null = null;

    @Output()
    public emitRegresaEvent: EventEmitter<void> = new EventEmitter<void>();

    public acciones: FlujoCapturaCedula[] = [];

    public constructor(
        public toastService: NotificacionService,
        private capturaCedulaService: CapturaCedulaService) { }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['cedulaData']) {
            console.info('cedulaData changed:', this.cedulaData);
            if (this.cedulaData?.tipoCedulaProcesar !== undefined && this.datosEvaluacionResultados !== null) {
                this.acciones = this.capturaCedulaService.getFlujoAcciones(this.cedulaData.tipoCedulaProcesar);
            } else {
                this.acciones = [];
            }
        }
        if (changes['datosEvaluacionResultados']) {
            console.info('datosEvaluacionResultados changed:', this.datosEvaluacionResultados);
        }
    }

    /* Enviar acción */
    public doSendAccion(accion: FlujoCapturaCedula) {
        console.log('Acción seleccionada:', accion);
        this.doUpdateEstatus(this.cedulaData?.idCapturaCedula || 0, accion.destino);
    }

    /**
     * Actualiza el estatus de la cédula
     */
    async doUpdateEstatus(idCapturaCedula: number, estatus: EstatusCedula): Promise<void> {
        const confirmed = await this.confirmDialog.confirm(`'¿Estás seguro que desea enviar a ${estatus.label}?'`);
        if (confirmed) {
            this.capturaCedulaService.doActualizarEstatus(idCapturaCedula, estatus.value)
                .pipe(takeUntil(this.destroy$))
                .subscribe({
                    next: (response) => {
                    console.log('Estatus actualizado:', response);
                    this.toastService.show('Estatus actualizado correctamente.', 'success');
                    timer(1000).subscribe(() => this.onRegresar());
                },
                error: (error) => {
                    console.error('Error al actualizar estatus:', error);
                    this.toastService.show('Error al actualizar estatus. Intente nuevamente.', 'error');
                }
            });
        }
    }

    public onRegresar(): void {
        this.emitRegresaEvent.emit();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

}
