import { Component, computed, inject, Input, OnChanges, OnDestroy, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SocioeconomicaService } from '../../../services/prueba-socioeconomica.service';
import { ImageKey, ImageRef, IMG_ACCEPT, IMG_LIMIT_BYTES, MAXLEN, PruebaSocioeconomicaDTO, SocioeconomicaTextosDTO } from '../../../models/socioeconomica.models';
import { CedulaData } from '../../../models/evaluacion-resultados.model';
import { CargaArchivosComponent } from '../../../../../../commons/carga-archivos/carga-archivos.component';
import { NotificacionService } from '../../../../../../commons/notificacion/notificacion.service';
import { ConfirmacionComponent } from '../../../../../../commons/confirmacion/confirmacion.component';
import { NotificacionComponent } from '../../../../../../commons/notificacion/notificacion.component';
import { catchError, map, Observable, of, Subject, takeUntil } from 'rxjs';
import { PruebaStore } from '../../../services/prueba-store.service';
import { FaseEvaluacionEnum } from '../../../../../../commons/enums/fase-evaluacion.enum';
import { GestorDocumentoService } from '../../../../../../commons/service/gestor-documento.service';
import { CapturaCedulaService } from '../../../services/captura-cedula.service';

@Component({
  selector: 'app-evaluacion-socioeconomica',
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    CargaArchivosComponent,
    NotificacionComponent,
    ConfirmacionComponent
  ],
  standalone: true,
  templateUrl: './evaluacion-socioeconomica.component.html',
  styleUrls: ['./evaluacion-socioeconomica.component.css']
})
export class EvaluacionSocioeconomicaComponent implements OnChanges, OnDestroy {

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  // Subject para manejar la destrucción del componente
  private destroy$ = new Subject<void>();

  @Input({ required: true, alias: 'cedulaData' })
  public cedulaData: CedulaData | null = null;
  
  public idPruebaSocioeconomica = signal<number | null>(null); // null -> alta; != null -> update
  private idCapturaCedula: number | null = null;

  private fb: FormBuilder = inject(FormBuilder);
  private pruebaStore: PruebaStore = inject(PruebaStore);
  private socioeconomicaService: SocioeconomicaService = inject(SocioeconomicaService);
  private gestorDocumentoService: GestorDocumentoService = inject(GestorDocumentoService);
  public toastService: NotificacionService = inject(NotificacionService);
  private capturaCedulaService = inject(CapturaCedulaService);

  // Estado
  loading = signal(false);
  saving = signal(false);
  isAlta = computed(() => this.idPruebaSocioeconomica() == null || this.idPruebaSocioeconomica() === 0);
  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);


  // Mapa de imágenes seleccionadas SOLO para el primer insert
  private imagenesFiles = new Map<ImageKey, File>();

  // IDs de imágenes devueltos por backend (tras primer create)
  public imagenesRefs: Record<ImageKey, ImageRef | null> = {
    ingresosImagen: null,
    gastosImagen: null,
    relIngresoGastoImagen: null,
    activosInmueblesImagen: null,
    activosVehiculosImagen: null,
    activosCuentasImagen: null,
    activosNegociosImagen: null,
    activosOtrosImagen: null,
    pasivosImagen: null,
    observacionesEcoImagen: null,
  };

  readonly IMG_ACCEPT = IMG_ACCEPT;
  readonly IMG_LIMIT_BYTES = IMG_LIMIT_BYTES;
  // Umbral para "rojo" (10% restante)
  private dangerThreshold = 0.1;

  // Formulario reactivo
  public form = this.fb.group({
    // Entorno Social
    entornoSocialObservaciones: ['', [Validators.required, Validators.maxLength(MAXLEN.ENTORNO_SOCIAL_OBS)]],
    // Información Académica
    infoAcademicaObservaciones: ['', [Validators.required, Validators.maxLength(MAXLEN.INFO_ACADEMICA_OBS)]],
    // Información Laboral
    infoLaboralObservaciones: ['', [Validators.required, Validators.maxLength(MAXLEN.INFO_LABORAL_OBS)]],
    // Análisis Económico
    ingresos: ['', [Validators.required, Validators.maxLength(MAXLEN.INGRESOS)]],
    gastos: ['', [Validators.required, Validators.maxLength(MAXLEN.GASTOS)]],
    relIngresoGasto: ['', [Validators.required, Validators.maxLength(MAXLEN.REL_ING_GAS)]],
    activosInmuebles: ['', [Validators.required, Validators.maxLength(MAXLEN.ACT_INMUEBLES)]],
    activosVehiculos: ['', [Validators.required, Validators.maxLength(MAXLEN.ACT_VEHICULOS)]],
    activosCuentas: ['', [Validators.required, Validators.maxLength(MAXLEN.ACT_CUENTAS)]],
    activosNegocios: ['', [Validators.required, Validators.maxLength(MAXLEN.ACT_NEGOCIOS)]],
    activosOtros: ['', [Validators.required, Validators.maxLength(MAXLEN.ACT_OTROS)]],
    pasivos: ['', [Validators.required, Validators.maxLength(MAXLEN.PASIVOS)]],
    observacionesEco: ['', [Validators.required, Validators.maxLength(MAXLEN.OBS_ECO)]],
    // Conclusiones
    conclusionesObservaciones: ['', [Validators.required, Validators.maxLength(MAXLEN.CONCLUSIONES_OBS)]],
  });

  constructor() {}

  /**
   * Detecta cambios en las propiedades de entrada.
   */
  ngOnChanges(): void {
    if (this.cedulaData?.idCapturaCedula) {
      this.capturaCedulaService.isConfiguradaAlertaRiesgo$
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => this.isHabilitadoGuardar.set(value));
      this.idCapturaCedula = this.cedulaData.idCapturaCedula;
      this.loading.set(true);
      this.socioeconomicaService.getPruebaSocioeconomicaByCapturaCedula(this.idCapturaCedula).
      pipe(takeUntil(this.destroy$)).
      subscribe({
        next: (dto) => {
          if (dto) {
            this.patchFromDto(dto);
          }
          this.loading.set(false);
        },
        error: (e) => {
          console.error('Error al cargar socioeconómica:', e);
          this.loading.set(false);
        },
      });
    }
  }

  /**
   * Actualiza el formulario con los datos de la prueba socioeconómica.
   * @param dto - Objeto con los datos de la prueba.
   */
  private patchFromDto(dto: PruebaSocioeconomicaDTO) {
    // Textos
    this.form.patchValue(dto.textos);

    // Imagenes: conservar IDs para updates individuales
    this.imagenesRefs = {
      ingresosImagen: dto.imagenes.ingresosImagen,
      gastosImagen: dto.imagenes.gastosImagen,
      relIngresoGastoImagen: dto.imagenes.relIngresoGastoImagen,
      activosInmueblesImagen: dto.imagenes.activosInmueblesImagen,
      activosVehiculosImagen: dto.imagenes.activosVehiculosImagen,
      activosCuentasImagen: dto.imagenes.activosCuentasImagen,
      activosNegociosImagen: dto.imagenes.activosNegociosImagen,
      activosOtrosImagen: dto.imagenes.activosOtrosImagen,
      pasivosImagen: dto.imagenes.pasivosImagen,
      observacionesEcoImagen: dto.imagenes.observacionesEcoImagen,
    };

    this.idPruebaSocioeconomica.set(dto.idPruebaSocioeconomica ?? null);
    // Actualizamos el estado de la prueba en el store
    this.pruebaStore.setPruebaState({
      id: dto.idPruebaSocioeconomica ?? null,
      prueba: FaseEvaluacionEnum.SOCIOECONOMICA
    });

  }

  // ------------- Contadores -------------
  public remaining(controlName: keyof SocioeconomicaTextosDTO, max: number): number {
    const value = this.form.get(controlName)?.value || '';
    return Math.max(0, max - value.length);
  }

  public isDanger(controlName: keyof SocioeconomicaTextosDTO, max: number): boolean {
    const remain = this.remaining(controlName, max);
    return remain <= max * this.dangerThreshold;
  }

  /**
   * Maneja la selección de una imagen, una alta o edición.
   * @param file - Archivo de imagen seleccionado.
   * @param key - Clave de la imagen.
   */
  public onImageSelected(file: File | null, key: ImageKey) {
    if (!file) return;

    const error = this.socioeconomicaService.validateImageFile(file);
    if (error) {
      this.toastService.show(error, 'warning');
      file = null;
      return;
    }

    if (this.isAlta()) {
      // En alta, almacenamos temporalmente para el "createAll"
      this.imagenesFiles.set(key, file);
    } else {
      // En update, debe existir un idDocumento para actualizar de forma individual
      const ref = this.imagenesRefs[key];
      if (!ref?.idDocumento) {
        if (this.idCapturaCedula) {
        this.socioeconomicaService.doInsertImageSocieconomica(this.idCapturaCedula, key, file)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (this.imagenesRefs[key]) {
                this.imagenesRefs[key].idDocumento = response.idDocumento;
              }
              this.toastService.show('Imagen subida exitosamente.', 'success');
            },
            error: (e) => {
              if (e.status === 400 && e.error) {
                this.toastService.show("No se pudo subir la imagen.", 'error');
              } else {
                console.error('Error al subir imagen:', e);
                this.toastService.show('Error al subir imagen.', 'error');
              }
            },
          });
        } else {
          this.toastService.show('No se puede subir la imagen sin haber creado la prueba socioeconómica.', 'error');
        }
        return;
      }      
      this.doUpdateFile(ref.idDocumento, file);
    }
  }

  /**
   * Solicitamos la confirmación antes de actualizar la imagen.
   */
  async doUpdateFile(idDocumento: number | null, file: File) {
    const confirmed = await this.confirmDialog.confirm('¿Estás seguro de actualizar la imagen?');
    if (confirmed) {
      this.handleFileUpload(idDocumento, file)
        .subscribe(success => {
          if (success === true) {
            this.toastService.show('Archivo actualizado exitosamente', 'success');
          } else {
            this.toastService.show('Error al actualizar el archivo', 'error');
          }
        });
    }
  }

  /**
   * Maneja la carga del archivo (actualización).
   */
  private handleFileUpload(idDocumento: number | null, file: File): Observable<boolean> {
    if (!idDocumento) {
      this.toastService.show('No se puede actualizar el archivo sin un ID de documento válido', 'error');
      return of(false);
    }
    return this.gestorDocumentoService.doActualizarDocumento(idDocumento, file)
      .pipe(
        map((response) => {
          return true;
        }), catchError((error) => {
          console.error('Error al actualizar el archivo:', error);
          return of(false);
        }),
        takeUntil(this.destroy$)
      );
  }

  /**
   * Maneja el envío del formulario, persistiendo los datos.
   */
  public onSubmit() {
    const textos = this.form.value as SocioeconomicaTextosDTO;

    // Validación por servicio (requerido)
    const validation = this.socioeconomicaService.validateFormValues(textos);
    if (!validation.valid) {
      validation.issues.forEach((issue) => {
        this.toastService.show(`${issue.message}`, 'warning');
      });
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    if (this.isAlta()) {
      // Alta: textos + imágenes (multipart)
      const imagenesFilesObj: Partial<Record<ImageKey, File>> = {};
      this.imagenesFiles.forEach((file, key) => (imagenesFilesObj[key] = file));
      // Creamos el registro.
      this.socioeconomicaService.createAll(this.idCapturaCedula, {
        textos,
        imagenesFiles: imagenesFilesObj 
      }).pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (dto) => {
            this.saving.set(false);
            this.patchFromDto(dto);
            this.imagenesFiles.clear();
            this.toastService.show('Registro creado correctamente.', 'success');
          },
          error: (e) => {
            console.error('Error al crear:', e);
            this.saving.set(false);
            this.toastService.show('No se pudo crear el registro.', 'error');
          },
        });
    } else {
      // Update: SOLO textos
      this.socioeconomicaService.updateTextos(this.idPruebaSocioeconomica(), textos)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (dto) => {
          this.saving.set(false);
          this.patchFromDto(dto); // por si backend normaliza
          this.toastService.show('Textos actualizados correctamente.', 'success');
        },
        error: (e) => {
          console.error('Error al actualizar textos:', e);
          this.saving.set(false);
          this.toastService.show('No se pudo actualizar el registro.', 'error');
        },
      });
    }
  }

  /**
   * Descarga un archivo existente.
   */
  public descargarArchivoExistente(idDocumento: number): void {
    if (!idDocumento) {
      this.toastService.show('No hay archivo para descargar', 'warning');
      return;
    }
    this.gestorDocumentoService.doDescargarDocumento(idDocumento)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {

          const contentType = response.headers.get('content-type');
          const disposition = response.headers.get('content-disposition');
          const filename = this.gestorDocumentoService.resolveFilename(disposition, contentType);

          const body = response.body;
          if (!body) {
            this.toastService.show('Respuesta vacía del servidor, no se pudo descargar el archivo.', 'error');
            return;
          }

          // Blob con el mime real si existe, o sin type si no vino.
          const blob = contentType ? new Blob([body], { type: contentType }) : new Blob([body]);

          // Descarga estándar vía <a>
          const blobUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;

          // Safari necesita el elemento dentro del DOM en algunos casos.
          const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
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
        }, error: () => {
          console.error('No se pudo cargar el documento');
          this.toastService.show('No se pudo cargar el documento', 'error');
        }
      });
  }

  /**
   * Elimina un archivo existente.
   */
  async doDeleteFile(idDocumento: number, tipo: ImageKey) {
    if (!idDocumento) {
      return;
    }
    const confirmed = await this.confirmDialog.confirm('¿Estás seguro de eliminar el archivo?');
    if (confirmed && idDocumento) {
        this.gestorDocumentoService.doEliminarDocumento(idDocumento)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
                next: (response) => {
                    if (response.status === 204) {
                        console.log('Documento eliminado exitosamente');
                        this.doLimpiarEstadoArchivo(tipo);
                        this.toastService.show('Documento eliminado exitosamente', 'success');
                    } else {
                        console.warn('Respuesta inesperada al eliminar documento:', response);
                        this.toastService.show('No se pudo eliminar el documento', 'error');
                    }
                },
                error: (error) => {
                    console.error('Error al eliminar documento:', error);
                    this.toastService.show('Error al eliminar el documento', 'error');
                }
            });
    }
  }

  /**
   * Limpia el estado del archivo en la referencia de imágenes.
   */
  private doLimpiarEstadoArchivo(tipo: ImageKey): void {
    switch (tipo) {
      case 'gastosImagen':
        if (this.imagenesRefs.gastosImagen) {
          this.imagenesRefs.gastosImagen.idDocumento = null;
        }
        break;
      case 'ingresosImagen':
        if (this.imagenesRefs.ingresosImagen) {
          this.imagenesRefs.ingresosImagen.idDocumento = null;
        }
        break;
      case 'relIngresoGastoImagen':
        if (this.imagenesRefs.relIngresoGastoImagen) {
          this.imagenesRefs.relIngresoGastoImagen.idDocumento = null;
        }
        break;
      case 'activosInmueblesImagen':
        if (this.imagenesRefs.activosInmueblesImagen) {
          this.imagenesRefs.activosInmueblesImagen.idDocumento = null;
        }
        break;
      case 'activosVehiculosImagen':
        if (this.imagenesRefs.activosVehiculosImagen) {
          this.imagenesRefs.activosVehiculosImagen.idDocumento = null;
        }
        break;
      case 'activosCuentasImagen':
        if (this.imagenesRefs.activosCuentasImagen) {
          this.imagenesRefs.activosCuentasImagen.idDocumento = null;
        }
        break;
      case 'activosNegociosImagen':
        if (this.imagenesRefs.activosNegociosImagen) {
          this.imagenesRefs.activosNegociosImagen.idDocumento = null;
        }
        break;
      case 'activosOtrosImagen':
        if (this.imagenesRefs.activosOtrosImagen) {
          this.imagenesRefs.activosOtrosImagen.idDocumento = null;
        }
        break;
      case 'pasivosImagen':
        if (this.imagenesRefs.pasivosImagen) {
          this.imagenesRefs.pasivosImagen.idDocumento = null;
        }
        break;
      case 'observacionesEcoImagen':
        if (this.imagenesRefs.observacionesEcoImagen) {
          this.imagenesRefs.observacionesEcoImagen.idDocumento = null;
        }
        break;
    }
  }

  /**
   * Maneja el envío del formulario, persistiendo los datos.
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.pruebaStore.clear();
  }

}
