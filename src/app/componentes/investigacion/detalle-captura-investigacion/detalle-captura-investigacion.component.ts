import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnDestroy, ViewChild } from '@angular/core';
import { CapturaInvestigacionService } from '../service/captura-investigacion.service';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-detalle-captura-investigacion',
  imports: [
    CommonModule,
    NotificacionComponent
  ],
  templateUrl: './detalle-captura-investigacion.component.html'
})
export class DetalleCapturaInvestigacionComponent implements OnChanges, OnDestroy {

  private destroy$ = new Subject<void>();

  @Input({ required: true, alias: 'idSolicitudEvaluacion' })
  public idSolicitudEvaluacion?: number;

  private idDocumentoInvestigacion?: number;
  public conclusionInvestigacion: string = '';

  public investigacionCargada: boolean = false;

  constructor(
    private toastService: NotificacionService,
    private capturaInvestigacionService: CapturaInvestigacionService) {}

  ngOnChanges(): void {
    this.investigacionCargada = false;
    if (this.idSolicitudEvaluacion) {
      this.capturaInvestigacionService.getInvestigacionAntecedentes(this.idSolicitudEvaluacion)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            if (response) {
              this.idDocumentoInvestigacion = response.idDocumentoInvestigacion;
              this.conclusionInvestigacion = response.conclusionInvestigacion || '';
              this.investigacionCargada = true;
            } else {
              this.idDocumentoInvestigacion = undefined;
              this.conclusionInvestigacion = '';
              this.investigacionCargada = false;
              console.log('No se encontraron antecedentes.');
            }
          },
          error: () => {
            this.toastService.show('Error al cargar los antecedentes.', 'error');
          }
        });
    }
  }

  // Ver documento de investigación
  public verDocumento() {
    if (!this.idDocumentoInvestigacion) {
      this.toastService.show('No hay documento para mostrar.', 'warning');
      return;
    }
    this.capturaInvestigacionService.verDocumento(this.idDocumentoInvestigacion ?? 0).
      subscribe({
        next: (response) => {
          const filename = this.getFileNameFromDisposition(response.headers.get('content-disposition'));
          const blob = new Blob([response.body!], { type: 'application/pdf' });
          const link = document.createElement('a');
          link.href = window.URL.createObjectURL(blob);
          link.download = filename || 'documento.pdf';
          link.click();
          window.URL.revokeObjectURL(link.href);
        }, error: () => {
          console.error('No se pudo cargar el documento');
        }
      });
  }

  /**
   * Extrae el nombre del archivo del encabezado Content-Disposition.
   * @param disposition El valor del encabezado Content-Disposition.
   * @returns El nombre del archivo o null si no se encuentra.
   */
  private getFileNameFromDisposition(disposition: string | null): string | null {
    if (!disposition) return null;
    const filenameRegex = /filename="(.+?)"/;
    const matches = filenameRegex.exec(disposition);
    return matches?.[1] || null;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
