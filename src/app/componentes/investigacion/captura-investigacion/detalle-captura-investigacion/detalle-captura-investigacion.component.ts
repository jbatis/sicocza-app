import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CapturaInvestigacionService } from '../../service/captura-investigacion.service';
import { IAntecedentesDatosCandidatoDetail } from '../../models/investigacion-antecedentes.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, Location } from '@angular/common';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { ConfirmacionComponent } from '../../../commons/confirmacion/confirmacion.component';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { catchError, of, switchMap, tap, timer } from 'rxjs';

@Component({
  selector: 'app-detalle-captura-investigacion',
  imports: [CommonModule,
      FormsModule,
      NotificacionComponent,
      ReactiveFormsModule,
      ConfirmacionComponent],
  templateUrl: './detalle-captura-investigacion.component.html'
})
export class DetalleCapturaInvestigacionComponent implements OnInit {

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  public solicitudForm: FormGroup;
  public selectedFile: File | null = null;
  public fileError: string | null = null;
  public botonPresionado: 'guardar' | 'concluir' | null = null;
  
  private idSolicitudEvaluacion?: any;
  private idDocumentoInvestigacion?: number;
  public candidatoDetail?: IAntecedentesDatosCandidatoDetail;
  public documentoExistente: boolean | null = null;

  constructor(
    private capturaInvestigacionService: CapturaInvestigacionService,
    private toastService: NotificacionService,
    private route: ActivatedRoute,
    private location: Location, 
    private fb: FormBuilder,) {
    this.solicitudForm = this.fb.group({
      conclusiones: ['', Validators.required]
    });
  }

ngOnInit(): void {
  this.route.paramMap
    .pipe(
      // Obtener idSolicitudEvaluacion desde la ruta
      tap(params => this.idSolicitudEvaluacion = params.get('idSolicitudEvaluacion')),

      // Llamada al primer servicio para obtener los datos del candidato
      switchMap(() => this.capturaInvestigacionService.getAntecedentesDatosCandidatoDetail(this.idSolicitudEvaluacion)),

      // Procesamos los datos y hacemos siguiente llamada si hay idInvestigacion
      tap((data: IAntecedentesDatosCandidatoDetail) => {
        this.candidatoDetail = {
          ...data,
          estadoCivil: data.estadoCivil?.toUpperCase() ?? '',
          objetivoEvaluacion: data.objetivoEvaluacion?.toUpperCase() ?? '',
          motivoEvaluacion: data.motivoEvaluacion?.toUpperCase() ?? '',
          puesto: data.puesto?.toUpperCase() ?? ''
        };
        this.documentoExistente = !!this.candidatoDetail.idInvestigacion;
      }),
      // Si hay idInvestigacion, hacemos otra llamada para obtener los datos de investigación
      // Si no hay idInvestigacion, devolvemos un observable con null.
      switchMap(() => {
        if (this.candidatoDetail?.idInvestigacion) {
          return this.capturaInvestigacionService.getInvestigacionAntecedente(this.candidatoDetail.idInvestigacion);
        } else {
          return of(null);
        }
      }),
      // Actualizar el formulario con los datos obtenidos
      tap(investigacion => {
        if (investigacion) {
          this.solicitudForm.patchValue({
            conclusiones: investigacion.conclusionInvestigacion
          });
          this.idDocumentoInvestigacion = investigacion.idDocumentoInvestigacion
        } else {
          this.solicitudForm.reset();
        }
        this.selectedFile = null;
      }),
      // Manejo de errores
      catchError(error => {
        console.error('Error durante la carga de datos:', error);
        this.toastService.show('Error al obtener datos de investigación.', 'error');
        return of(null);
      })
    )
    .subscribe();
}
  
  public transformToUppercase(event: Event, controlName: string) {
    const control = this.solicitudForm.get(controlName);
    if (control) {
      const uppercaseValue = control.value?.toUpperCase();
      control.setValue(uppercaseValue, { emitEvent: false }); // Evita bucles infinitos
    } 
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file && file.type === 'application/pdf') {
      this.selectedFile = file;
      this.fileError = null;
    } else {
      this.fileError = 'Solo se permite un archivo PDF.';
      this.selectedFile = null;
    }
  }

  onSubmit() {
    if (this.solicitudForm.invalid || !this.selectedFile) {
      return;
    }
    if (this.solicitudForm.valid && this.selectedFile) {
      let estatusInvestigacion = 0;
      if (this.botonPresionado === 'guardar') {
        estatusInvestigacion = 1; // Guardado
      } else if (this.botonPresionado === 'concluir') {
        estatusInvestigacion = 2; // Concluido
      }

      const formData = new FormData();
      formData.append('conclusiones', this.solicitudForm.get('conclusiones')?.value);
      formData.append('idSolicitudEvaluacion', this.idSolicitudEvaluacion);
      formData.append('estatusInvestigacion', estatusInvestigacion.toString());
      formData.append('archivo', this.selectedFile);
      this.doSendData(formData);
    }
  }

  async doSendData(formData: FormData) {
    const confirmed = await this.confirmDialog.confirm('¿Estás seguro de guardar la programación?');
    if (confirmed) {
      this.capturaInvestigacionService.doSaveInvestigacionAntecedentes(formData).subscribe({
        next: (result) => {
          this.toastService.show(result.body?.mensaje ?? '', 'success');
          timer(1000).subscribe(() => this.location.back());
        }, error: (error) => {
            console.error('Error al tratar de guardar la captura de investigación.', error);
            this.toastService.show('Error al tratar de guardar la captura de investigación.', 'error');
        },
      });
    }
  }

  public regresar() {
    this.location.back();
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

}
