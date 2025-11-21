import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  DetalleSegmentoIntegracionView,
  SegmentoDetalleIntegracionEnum,
  segmentoAceptaArchivo,
} from '../../../models/common-integracion.model';
import { IntegracionDetalleService } from '../../../service/integracion.detalle.service';
import { GestorDocumentoService } from '../../../../commons/service/gestor-documento.service';
import { Subject, takeUntil } from 'rxjs';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { DataidIntegracionCedulaCommon, EstatusCedulaIntegracion } from '../../../models/cedula-integracion.model';

@Component({
  selector: 'app-componente-common-integracion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './componente-common-integracion.component.html',
  styleUrls: ['./componente-common-integracion.component.css'],
})
export class ComponenteCommonIntegracionComponent implements OnChanges, OnDestroy {
  private fb = inject(FormBuilder);
  public toastService: NotificacionService = inject(NotificacionService);
  private integracionDetalleService = inject(IntegracionDetalleService);
  private gestorDocumentoService: GestorDocumentoService = inject(
    GestorDocumentoService
  );

  private readonly dataIntegracionSig = signal<DataidIntegracionCedulaCommon | null>(null);

  @Input({ required: true })
  set dataIntegracion(value: DataidIntegracionCedulaCommon | null) {
    this.dataIntegracionSig.set(value);
  }
  
  @Input({ required: true }) 
  public segmento!: SegmentoDetalleIntegracionEnum;

  readonly mostrarAperturar = computed(() => {
    const estatus = this.dataIntegracionSig()?.estatusCedulaIntegracion;
    return estatus === EstatusCedulaIntegracion.CEDULA_PENDIENTE ||
          estatus === EstatusCedulaIntegracion.CEDULA_ELABORACION ||
          estatus === EstatusCedulaIntegracion.CEDULA_REVISION ||
          estatus === EstatusCedulaIntegracion.CEDULA_AUTORIZACION ||
          estatus === EstatusCedulaIntegracion.CEDULA_VALIDACION;
  });

  readonly MAX = 8000;

  public form = this.fb.group({
    texto: ['', [Validators.required, Validators.maxLength(this.MAX)]],
  });

  private archivo: File | null = null;
  loading = signal(false);
  successMsg = signal<string | null>(null);
  errorMsg = signal<string | null>(null);

  archivoNombre = signal<string | null>(null);
  private destroy$ = new Subject<void>();
  vista = signal<DetalleSegmentoIntegracionView | null>(null);

  aceptaArchivo = () => {
    // Preferimos la info del backend si ya cargó la vista
    const v = this.vista();
    if (v) return v.aceptaArchivo;
    return segmentoAceptaArchivo(this.segmento);
  };

  public ngOnChanges(): void {
    this.onReset();
    this.cargarVista();
  }

  public doDescargarDocumento() {
    const idDocumento = this.vista()?.documentoId;
    if (!idDocumento) {
      console.error('No hay documento asociado para descargar');
      this.toastService.show(
        'No hay documento asociado para descargar',
        'error'
      );
      return;
    }

    this.gestorDocumentoService
      .doDescargarDocumento(idDocumento)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          const contentType = response.headers.get('content-type');
          const disposition = response.headers.get('content-disposition');
          const filename = this.gestorDocumentoService.resolveFilename(
            disposition,
            contentType
          );

          const body = response.body;
          if (!body) {
            this.toastService.show(
              'Respuesta vacía del servidor, no se pudo descargar el archivo.',
              'error'
            );
            return;
          }

          // Blob con el mime real si existe, o sin type si no vino.
          const blob = contentType
            ? new Blob([body], { type: contentType })
            : new Blob([body]);

          // Descarga estándar vía <a>
          const blobUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;

          // Safari necesita el elemento dentro del DOM en algunos casos.
          const isSafari = /^((?!chrome|android).)*safari/i.test(
            navigator.userAgent
          );
          if (isSafari) {
            link.target = '_blank';
          }
          // Identificamos el nombre del archivo
          link.download = filename || 'archivo';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          // Liberar URL
          window.URL.revokeObjectURL(blobUrl);
          this.toastService.show('Descarga iniciada', 'success');
        },
        error: () => {
          console.error('No se pudo cargar el documento');
          this.toastService.show('No se pudo cargar el documento', 'error');
        },
      });
  }

  private cargarVista() {
    this.loading.set(true);
    this.integracionDetalleService
      .getSegmento(this.dataIntegracionSig()?.idIntegracionCedula ?? 0, this.segmento)
      .subscribe({
        next: (view) => {
          this.vista.set(view);
          if (view?.texto) {
            this.form.patchValue({ texto: view.texto });
          }
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          const msg =
            err?.error?.message ||
            'No fue posible cargar la información del segmento.';
          this.errorMsg.set(`${msg} (HTTP ${err.status || '??'})`);
        },
      });
  }

  public onFileChange(evt: Event) {
    const input = evt.target as HTMLInputElement;
    const file = input.files && input.files.length ? input.files[0] : null;
    this.archivo = file;
    this.archivoNombre.set(file ? file.name : null);
  }

  public onReset() {
    this.form.reset();
    this.archivo = null;
    this.archivoNombre.set(null);
    this.successMsg.set(null);
    this.errorMsg.set(null);
    // restaurar texto desde la vista
    const v = this.vista();
    if (v?.texto) this.form.patchValue({ texto: v.texto });
  }

  public onSubmit() {
    this.successMsg.set(null);
    this.errorMsg.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);

    const payload = {
      detalleIntegracion: this.form.value.texto ?? '',
      documento: this.aceptaArchivo() ? this.archivo : null,
    };

    this.integracionDetalleService
      .doActualizarSegmento(this.dataIntegracionSig()?.idIntegracionCedula ?? 0, this.segmento, payload)
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.successMsg.set('Segmento actualizado correctamente.');
          // refrescar vista para ver metadatos del nuevo documento
          this.cargarVista();
          // limpiar selección local de archivo
          this.archivo = null;
          this.archivoNombre.set(null);
        },
        error: (err) => {
          this.loading.set(false);
          const msg =
            err?.error?.message || 'No fue posible actualizar el segmento.';
          this.errorMsg.set(`${msg} (HTTP ${err.status || '??'})`);
        },
      });
  }

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
