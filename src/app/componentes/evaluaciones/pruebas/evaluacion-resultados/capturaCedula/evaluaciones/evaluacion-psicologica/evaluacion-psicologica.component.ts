import { Component, Input, OnChanges, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { ComboModel } from '../../../../../../commons/models/combo.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PruebaPsicologica, PruebaPsicologicaDetalleDTO, PruebaPsicologicaDTO, PruebaPsicologicaSimpleDTO } from '../../../models/evaluacion-pruebas.models';
import { CargaArchivosComponent } from '../../../../../../commons/carga-archivos/carga-archivos.component';
import { PruebaPsicologicaService } from '../../../services/prueba-psicologica.service';
import { catchError, EMPTY, map, Observable, of, Subject, takeUntil, tap } from 'rxjs';
import { NotificacionService } from '../../../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../../../commons/notificacion/notificacion.component';
import { CedulaData } from '../../../models/evaluacion-resultados.model';
import { GestorDocumentoService } from '../../../../../../commons/service/gestor-documento.service';
import { ConfirmacionComponent } from '../../../../../../commons/confirmacion/confirmacion.component';
import { PruebaStore } from '../../../services/prueba-store.service';
import { FaseEvaluacionEnum } from '../../../../../../commons/enums/fase-evaluacion.enum';
import { CapturaCedulaService } from '../../../services/captura-cedula.service';

@Component({
  selector: 'app-evaluacion-psicologica',
  imports: [
    CommonModule,
    FormsModule,
    CargaArchivosComponent,
    NotificacionComponent,
    ConfirmacionComponent
  ],
  templateUrl: './evaluacion-psicologica.component.html',
  styleUrl: './evaluacion-psicologica.component.css'
})
export class EvaluacionPsicologicaComponent implements OnChanges, OnDestroy {

  submitted = false;
  public esEdicion = false;
  // ID de la evaluación psicológica (id_prueba_psicologica)
  idEvaluacion: number | null = null;

  coeficienteIntelectualSelected: ComboModel | null = null;
  coeficienteTexto = '';
  coeficienteArchivo: File | null = null;
  coeficienteId: number | null = null;
  idDocumentoCoeficiente: number | null = null;

  proyectivaSelected: ComboModel | null = null;
  proyectivaTexto = '';
  proyectivaArchivo: File | null = null;
  proyectivaId: number | null = null;
  idDocumentoProyectiva: number | null = null;

  estructuradaSelected: ComboModel | null = null;
  estructuradaTexto = '';
  estructuradaArchivo: File | null = null;
  estructuradaId: number | null = null;
  idDocumentoEstructurada: number | null = null;

  coeficienteIntelectualOptions: ComboModel[] = [
    { value: 1, label: 'Otis Gamma' },
    { value: 2, label: 'Terman' },
    { value: 3, label: 'Raven' },
    { value: 4, label: 'Wonderlic' },
  ];

  proyectivaOptions: ComboModel[] = [
    { value: 1, label: 'Test de la Figura Humana' },
    { value: 2, label: 'Test de la persona bajo la lluvia' },
  ];

  estructuradaOptions: ComboModel[] = [
    { value: 1, label: 'prueba' },
    { value: 2, label: '16 PF' },
    { value: 3, label: 'IPG' },
    { value: 4, label: 'MMPI-2RF' },
    { value: 5, label: 'MMPI-2' },
  ];

  otrasOptions: ComboModel[] = [
    { value: 1, label: 'prueba' },
    { value: 2, label: 'Allport' },
    { value: 3, label: 'BDI(Beck)' },
    { value: 4, label: 'Cleaver' },
    { value: 5, label: 'Idare' },
    { value: 6, label: 'Kostick' },
    { value: 7, label: 'Lifo' },
    { value: 8, label: 'MMSE' },
    { value: 9, label: 'MoCA' },
    { value: 10, label: 'Moss' },
    { value: 11, label: 'Thurstone' },
    { value: 12, label: 'Zavic' },
  ];

  otrasFilas: { id?: number | null; selected: ComboModel | null; texto: string; archivo: File | null, idDocumento: number | null }[] = [
    { selected: null, texto: '', archivo: null, idDocumento: null },
  ];

  private destroy$ = new Subject<void>();

  @Input({ required: true, alias: 'cedulaData' })
  public cedulaData: CedulaData | null = null;

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  constructor(
    private pruebaStore: PruebaStore,
    public toastService: NotificacionService,
    private gestorDocumentoService: GestorDocumentoService,
    private pruebaPsicologicaService: PruebaPsicologicaService,
    private capturaCedulaService: CapturaCedulaService) {}

  ngOnChanges(): void {
    this.esEdicion = false;
    // Verificar si tenemos datos de cédula para cargar evaluación existente
    if (this.cedulaData?.idCapturaCedula) {
      this.cargarDatosDesdeBackend(this.cedulaData.idCapturaCedula);
      this.capturaCedulaService.isConfiguradaAlertaRiesgo$
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => this.isHabilitadoGuardar.set(value));
    }
  }

  agregarFila(): void {
    this.otrasFilas.push({ selected: null, texto: '', archivo: null, idDocumento: null });
  }

  public eliminarFila(index: number): void {
    if (this.otrasFilas.length > 1) {
      this.otrasFilas.splice(index, 1);
    }
  }

  public doUpdateDataPruebaByTipo(tipo: 'coeficiente' | 'proyectiva' | 'estructurada'): void {
    let pruebaPsicologicaDetalle: PruebaPsicologicaDetalleDTO;
    switch (tipo) {
      case 'coeficiente':
        pruebaPsicologicaDetalle = {
          id: this.coeficienteId || undefined,
          tipo: this.coeficienteIntelectualSelected!,
          observaciones: this.coeficienteTexto
        }
        break;
      case 'proyectiva':
        pruebaPsicologicaDetalle = {
          id: this.proyectivaId || undefined,
          tipo: this.proyectivaSelected!,
          observaciones: this.proyectivaTexto
        }
        break;
      case 'estructurada':
        pruebaPsicologicaDetalle = {
          id: this.estructuradaId || undefined,
          tipo: this.estructuradaSelected!,
          observaciones: this.estructuradaTexto
        }
        break;
      default:
        return;
    }
    this.pruebaPsicologicaService.doUpdatePruebaPsicologicaDetalle(pruebaPsicologicaDetalle)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            this.toastService.show('Fila actualizada correctamente', 'success');
          }, error: (err) => {
            console.error('Error al actualizar fila:', err);
            this.toastService.show('Error al actualizar fila', 'error');
          }
        });
  }


  /**
   * Maneja la actualización de una fila específica
   * @param index Índice de la fila a actualizar
   */
  public doUpdateFila(index: number): void {
    this.doIdentificaUpdateFila(index);
  }

  /**
   * Guarda los datos de una fila en la prueba psicológica
   * @param index Índice de la fila a guardar
   * @returns 
   */
  private guardarFila(index: number): void {
    const fila = this.otrasFilas[index];
    if (!fila.selected || !fila.texto.trim() || !fila.archivo) {
      this.toastService.show('Por favor, complete todos los campos de la fila antes de guardar.', 'warning');
      return;
    }
    let pruebaPsicologicaDetalle: PruebaPsicologicaSimpleDTO = {
      id: fila.id || undefined,
      tipo: fila.selected,
      observaciones: fila.texto,
      idDocumento: fila.idDocumento ? fila.idDocumento : 0
    };
    let archivo: File | null = fila.archivo;
    this.pruebaPsicologicaService.doSavePruebaPsicologicaDetalle(this.idEvaluacion!, pruebaPsicologicaDetalle, archivo)
    .subscribe({
      next: (response) => {
        fila.id = response.body?.id || null;
        fila.idDocumento = response.body?.idDocumento || null;
        this.toastService.show('Fila guardada correctamente', 'success');
      },
      error: (err) => {
        this.toastService.show('Error al guardar fila: ' + err.error.mensaje, 'error');
      }
    });
  }

  /**
   * Identifica si una fila debe ser actualizada o no
   * @param index Índice de la fila a actualizar
   */
  private doIdentificaUpdateFila(index: number): void {
    const fila = this.otrasFilas[index];
    if (fila.id) {
      // Si ya tiene ID, es una actualización
      let payload: PruebaPsicologicaDetalleDTO = {
        id: fila.id,
        tipo: fila.selected!,
        observaciones: fila.texto
      };
      this.pruebaPsicologicaService.doUpdatePruebaPsicologicaDetalle(payload)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            this.toastService.show('Fila actualizada correctamente', 'success');
          }, error: (err) => {
            console.error('Error al actualizar fila:', err);
            this.toastService.show('Error al actualizar fila', 'error');
          }
        });
    } else {
      // Si no tiene ID, es una nueva fila
      this.guardarFila(index);
    }
  }

  /**
   * Guarda los datos de la evaluación psicológica
   */
  public guardar(): void {
    this.submitted = true;
    const otrasValidas = this.otrasFilas.every(f => f.selected && f.texto.trim() && f.archivo);
    if (
      !this.coeficienteIntelectualSelected ||
      !this.coeficienteTexto.trim() ||
      !this.coeficienteArchivo ||
      !this.proyectivaSelected ||
      !this.proyectivaTexto.trim() ||
      !this.proyectivaArchivo ||
      !this.estructuradaSelected ||
      !this.estructuradaTexto.trim() ||
      !this.estructuradaArchivo ||
      !otrasValidas) {
      this.toastService.show('Por favor, complete todos los campos antes de guardar.', 'error');
      return;
    }

    const payload: PruebaPsicologica = {
      id: this.idEvaluacion || undefined,
      idCapturaCedula: this.cedulaData ? this.cedulaData.idCapturaCedula : 0,
      coeficienteIntelectual: {
        id: this.coeficienteId || undefined,
        tipo: this.coeficienteIntelectualSelected!,
        observaciones: this.coeficienteTexto,
        archivo: this.coeficienteArchivo!,
      },
      proyectiva: {
        id: this.proyectivaId || undefined,
        tipo: this.proyectivaSelected!,
        observaciones: this.proyectivaTexto,
        archivo: this.proyectivaArchivo!,
      },
      estructurada: {
        id: this.estructuradaId || undefined,
        tipo: this.estructuradaSelected!,
        observaciones: this.estructuradaTexto,
        archivo: this.estructuradaArchivo!,
      },
      otras: this.otrasFilas.map(f => ({
        id: f.id || undefined,
        tipo: f.selected!,
        observaciones: f.texto,
        archivo: f.archivo!,
      })),
    };

    this.pruebaPsicologicaService.doSavePruebaPsicologica(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.esEdicion = true;
          this.toastService.show('Evaluación psicológica guardada exitosamente', 'success');
          this.cargarDatosDesdeBackend(payload.idCapturaCedula);
        },
        error: (err) => {
          this.toastService.show('Error al cargar datos de cédula: ' + err.error.mensaje, 'error');
        }
      });
  }

  /**
   * Carga los datos de la evaluación psicológica desde el backend
   * @param idCapturaCedula - ID de la captura de cédula
   */
  private cargarDatosDesdeBackend(idCapturaCedula: number): void {
    this.pruebaPsicologicaService
      .getPruebaPsicologicaPorCapturaCedula(idCapturaCedula)
      .pipe(
        tap(dto => this.aplicarDto(dto, /*esEdicion*/ true)),
        // Si 404, intenta inicializar
        catchError(err => {
          if (err?.status === 404) {
            // Mantén el formulario vacío pero prepara estado base desde backend
            return this.pruebaPsicologicaService.doInitPruebaPsicologica(idCapturaCedula).pipe(
              map(resp => resp?.body as PruebaPsicologicaDTO | null),
              tap(dto => this.aplicarDto(dto, /*esEdicion*/ false)),
              // Si doInit también falla, lo manejamos abajo
              catchError(initErr => {
                console.error('Error al inicializar evaluación psicológica:', initErr);
                this.toastService.show('Error al inicializar evaluación psicológica', 'error');
                return EMPTY;
              })
            );
          }
          console.error('Error al cargar datos de evaluación psicológica:', err);
          this.toastService.show('Error al cargar datos de evaluación psicológica', 'error');
          return EMPTY; // Cortamos el stream, ya mostramos el toast
        }),
        takeUntil(this.destroy$),
      )
      .subscribe(); // Sin lógica en subscribe; todo está en el pipeline
  }

  private aplicarDto(dto: PruebaPsicologicaDTO | null | undefined, esEdicion: boolean): void {
    if (!dto) {
      this.toastService.show('No se recibieron datos válidos de la evaluación psicológica', 'error');
      return;
    }
    this.mapearDatosDelBackend(dto);
    this.pruebaStore.setPruebaState({
      id: dto.id ?? null,
      prueba: FaseEvaluacionEnum.PSICOLOGICA
    });
    this.esEdicion = esEdicion;
  }

  /**
   * Mapea los datos del backend a las propiedades del componente
   * @param data - Datos de la prueba psicológica obtenidos del backend
   */
  private mapearDatosDelBackend(data: PruebaPsicologicaDTO | null): void {
    this.idEvaluacion = data?.id || null;
    // Mapear coeficiente intelectual
    if (data?.coeficienteIntelectual) {
      this.coeficienteIntelectualSelected = this.encontrarOpcionPorValue(
        this.coeficienteIntelectualOptions, 
        data.coeficienteIntelectual.tipo.value
      );
      this.coeficienteTexto = data.coeficienteIntelectual.observaciones;
      this.coeficienteId = data.coeficienteIntelectual.id || null;
      this.idDocumentoCoeficiente = data.coeficienteIntelectual.idDocumento || null;
    }

    // Mapear proyectiva
    if (data?.proyectiva) {
      this.proyectivaSelected = this.encontrarOpcionPorValue(
        this.proyectivaOptions, 
        data.proyectiva.tipo.value
      );
      this.proyectivaTexto = data.proyectiva.observaciones;
      this.proyectivaId = data.proyectiva.id || null;
      this.idDocumentoProyectiva = data.proyectiva.idDocumento || null;
    }

    // Mapear estructurada
    if (data?.estructurada) {
      this.estructuradaSelected = this.encontrarOpcionPorValue(
        this.estructuradaOptions, 
        data.estructurada.tipo.value
      );
      this.estructuradaTexto = data.estructurada.observaciones;
      this.estructuradaId = data.estructurada.id || null;
      this.idDocumentoEstructurada = data.estructurada.idDocumento || null;
    }

    // Mapear otras
    if (data?.otras && data.otras.length > 0) {
      this.otrasFilas = data.otras.map(otra => ({
        id: otra.id || null,
        selected: this.encontrarOpcionPorValue(this.otrasOptions, otra.tipo.value),
        texto: otra.observaciones,
        archivo: null,
        idDocumento: otra.idDocumento || null
      }));
    }
  }

  /**
   * Encuentra una opción en un array de ComboModel por su value
   */
  private encontrarOpcionPorValue(opciones: ComboModel[], value: any): ComboModel | null {
    return opciones.find(opcion => opcion.value === value) || null;
  }

  /**
   * Maneja el cambio de archivo desde el componente hijo
   * @param file - Archivo seleccionado
   * @param target - Identificador del campo que se está actualizando
   * @param index - Índice en caso de ser una fila dinámica (opcional)
   */
  public onFileChange(file: File, target: string, index?: number): void {
    if (file) {
      if (file.size > 500 * 1024) {
        this.toastService.show('El archivo excede los 500KB', 'warning');
        return;
      }
      if (target === 'coeficienteArchivo') {
        if (this.idDocumentoCoeficiente && this.idDocumentoCoeficiente !== null) {
          this.doUpdateFile(this.idDocumentoCoeficiente, file);
        } else {
          this.coeficienteArchivo = file;
        }
      } else if (target === 'proyectivaArchivo') {
        if (this.idDocumentoProyectiva && this.idDocumentoProyectiva !== null) {
          this.doUpdateFile(this.idDocumentoProyectiva, file);
        } else {
          this.proyectivaArchivo = file;
        }
      } else if (target === 'estructuradaArchivo') {
        if (this.idDocumentoEstructurada && this.idDocumentoEstructurada !== null) {
          this.doUpdateFile(this.idDocumentoEstructurada, file);
        } else {
          this.estructuradaArchivo = file;
        }
      } else if (target === 'otrasArchivo' && index !== undefined) {
        if (this.otrasFilas[index].idDocumento && this.otrasFilas[index].idDocumento !== null) {
          this.doUpdateFile(this.otrasFilas[index].idDocumento, file);
        } else {
          this.otrasFilas[index].archivo = file;
        }
      }
    }
  }

  /**
   * Elimina un archivo existente con confirmación
   * @param tipo - Tipo de archivo ('coeficiente', 'proyectiva', 'estructurada', 'otras')
   * @param index - Índice en caso de ser una fila dinámica (opcional)
   */
  async doDeleteFile(idDocumento: number, tipo: 'coeficiente' | 'proyectiva' | 'estructurada' | 'otras', index?: number) {
    // Verificar si se proporcionó un ID de documento válido
    if (!idDocumento) {
      this.toastService.show('No hay archivo para eliminar', 'warning');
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
                        this.doLimpiarEstadoArchivo(tipo, index);
                        this.eliminarFila(index!);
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
   * Limpia el estado del archivo según el tipo y el índice
   * @param tipo - Tipo de archivo ('coeficiente', 'proyectiva', 'estructurada', 'otras')
   * @param index - Índice en caso de ser una fila dinámica (opcional)
   */
  private doLimpiarEstadoArchivo(tipo: 'coeficiente' | 'proyectiva' | 'estructurada' | 'otras', index?: number): void {
    switch (tipo) {
      case 'coeficiente':
        this.coeficienteArchivo = null;
        this.idDocumentoCoeficiente = null;
        break;
      case 'proyectiva':
        this.proyectivaArchivo = null;
        this.idDocumentoProyectiva = null;
        break;
      case 'estructurada':
        this.estructuradaArchivo = null;
        this.idDocumentoEstructurada = null;
        break;
      case 'otras':
        if (index !== undefined && this.otrasFilas[index]) {
          this.otrasFilas[index].archivo = null;
          this.otrasFilas[index].idDocumento = null;
        }
        break;
    }
  }

  /**
   * Actualiza el archivo de coeficiente intelectual con confirmación
   * @param idDocumento - ID del documento a actualizar
   * @param file - Archivo a subir
   */
  async doUpdateFile(idDocumento: number | null, file: File) {
    const confirmed = await this.confirmDialog.confirm('¿Estás seguro de actualizar la imagen?');
    if (confirmed) {
      this.handleFileUpload(idDocumento, file)
        .subscribe(success => {
          if (success) {
                this.coeficienteArchivo = file;
              }
        });
    }
  }

  /**
   * Maneja la subida de archivo y retorna un Observable que indica si fue exitoso
   * @param idDocumento - ID del documento a actualizar
   * @param file - Archivo a subir
   * @returns Observable<boolean> que emite true si fue exitoso, false si falló
   */
  private handleFileUpload(idDocumento: number | null, file: File): Observable<boolean> {
    if (!idDocumento) {
      this.toastService.show('No se puede actualizar el archivo sin un ID de documento válido', 'error');
      return of(false);
    }
    return this.gestorDocumentoService.doActualizarDocumento(idDocumento, file)
      .pipe(
        map((response) => {
          this.toastService.show('Archivo actualizado exitosamente', 'success');
          return true;
        }), catchError((error) => {
          console.error('Error al actualizar el archivo:', error);
          this.toastService.show('Error al actualizar el archivo', 'error');
          return of(false);
        }),
        takeUntil(this.destroy$)
      );
  }

  /**
  * Maneja la descarga de un archivo existente
  * @param idDocumento - ID del documento a descargar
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
          const filename = this.gestorDocumentoService.getFileNameFromDisposition(response.headers.get('content-disposition'));
          const blob = new Blob([response.body!], { type: 'application/jpg' });
          const link = document.createElement('a');
          link.href = window.URL.createObjectURL(blob);
          link.download = filename || 'documento.jpg';
          link.click();
          window.URL.revokeObjectURL(link.href);
        }, error: () => {
          console.error('No se pudo cargar el documento');
          this.toastService.show('No se pudo cargar el documento', 'error');
        }
      });
  }


  /**
   * Método con confirmación antes de eliminar
   */
  async confirmarYEliminarDetalle(idDetalle: number | null | undefined, index: number) {
    if (idDetalle !== null && idDetalle !== undefined) {
      const confirmed = await this.confirmDialog.confirm(
          '¿Estás seguro de eliminar este detalle de prueba psicológica?'
      );
      if (confirmed) {
          this.eliminarDetalleOtra(idDetalle, index);
      }
    } else {
        // Si no hay ID, simplemente eliminar la fila localmente
        this.eliminarFila(index);
    }
  }

  /**
   * Elimina un detalle de "otras" pruebas psicológicas
   * @param idDetalle - ID del detalle a eliminar
   * @param index - Índice en el array para actualizar la UI
   */
  private eliminarDetalleOtra(idDetalle: number, index: number): void {
      this.pruebaPsicologicaService.doEliminarDetalleOtra(idDetalle)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
          next: (response) => {
              if (response.status === 200 && response.body?.estatus === 'success') {
                  // Eliminar del array local
                  this.otrasFilas.splice(index, 1);
                  this.toastService.show(response.body.mensaje, 'success');
                  console.log('Detalle eliminado exitosamente:', response.body);
              } else {
                  this.toastService.show('No se pudo eliminar el detalle', 'error');
              }
          }, error: (error) => {
              console.error('Error al eliminar detalle:', error);
              // Manejar errores según el status code
              if (error.status === 500 && error.error?.mensaje) {
                  this.toastService.show(error.error.mensaje, 'error');
              } else {
                  this.toastService.show('Error al eliminar el detalle', 'error');
              }
          }
      });
  }


  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

} 
