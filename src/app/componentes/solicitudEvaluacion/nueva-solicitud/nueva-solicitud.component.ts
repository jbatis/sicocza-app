import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { SolicitudFormService } from './nueva-solicitud-form.service';
import { ComboModel } from '../../commons/models/combo.model';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { catchError, forkJoin, from, Observable, of, switchMap, tap, timer } from 'rxjs';
import {
  ISolicitudEvaluacion,
  NewSolicitudEvaluacion,
} from '../solicitud-evaluacion.model';
import { ConfirmacionComponent } from '../../commons/confirmacion/confirmacion.component';
import { CatalogoEvaluacionService } from '../service/catalogos-evaluacion.service';
import { CancelarSolicitudEvaluacionComponent } from '../../commons/cancelar-solicitud-evaluacion/cancelar-solicitud-evaluacion.component';
import { CancelacionSolicitudRequest } from '../../commons/models/cancelacion-solicitud.models';
import { CancelacionSolicitudService } from '../../commons/service/cancelacion-solicitud.service';


@Component({
  selector: 'app-nueva-solicitud',
  imports: [
    CommonModule,
    FormsModule,
    NotificacionComponent,
    ReactiveFormsModule,
    ConfirmacionComponent,
    CancelarSolicitudEvaluacionComponent
  ],
  templateUrl: './nueva-solicitud.component.html',
  styleUrl: './nueva-solicitud.component.css',
})
export class NuevaSolicitudComponent implements OnInit {
  
  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  @ViewChild('confirmDialogValidate') 
  public confirmDialogValidate!: ConfirmacionComponent;

  private toastService = inject(NotificacionService);
  private solicitudFormService = inject(SolicitudFormService);
  private solicitudEvaluacionServiceService = inject(SolicitudEvaluacionServiceService);
  private catalogoEvaluacionService = inject(CatalogoEvaluacionService);
  private cancelacionSolicitudService = inject(CancelacionSolicitudService);
  
  public mostrarModal = false;

  // Formulario de solicitud de evaluación
  public solicitudForm = this.solicitudFormService.createSolicitudEvaluacionFormGroup();

  // Lista de las instituciones a buscar...
  public institucionesFiltradas: ComboModel[] = [];

  // Control de visibilidad del dropdown
  public mostrarDropdown = false;

  // por default la funcionalidad de la pantalla es un insert.
  private tipoPantalla = 'INSERT';

  //public instituciones: ComboModel[] = [];
  public solicitantes: ComboModel[] = [];
  public viasSolicitud: ComboModel[] = [];
  public objetivosEvaluacion: ComboModel[] = [];
  public estadosCiviles: ComboModel[] = [];
  public estados: ComboModel[] = [];
  public puestos: ComboModel[] = [];
  public niveles: ComboModel[] = [];
  public unidadesResponsables: ComboModel[] = [];
  public generos: ComboModel[] = [];
  public escolaridades: ComboModel[] = [];
  public motivosEvaluacion: ComboModel[] = [];
  public unidadesAdministrativas: ComboModel[] = [];

  /**
   * Constructor
   * @param router
   */
  constructor(private router: Router, private route: ActivatedRoute) { }

  private idSolicitudEvaluacion: number = 0;

  /**
   * Se realiza la carga de los catálogos, al inicializar el componente de forma asincrona.
   */
  public ngOnInit(): void {
    this.doLoadCatalogos();
    this.route.paramMap.subscribe(params => {
      let idSolicitudEvaluacionParam = params.get('idSolicitudEvaluacion');
      if (idSolicitudEvaluacionParam) {
        this.idSolicitudEvaluacion = Number(idSolicitudEvaluacionParam);
        if (isNaN(this.idSolicitudEvaluacion)) {
          console.error('El ID de la solicitud de evaluación no es un número válido:', idSolicitudEvaluacionParam);
          this.toastService.show('El ID de la solicitud de evaluación no es un número válido.', 'error');
          this.regresar();
          return;
        }
        this.tipoPantalla = 'UPDATE';
        this.solicitudEvaluacionServiceService.getSolicitudCandidatos(this.idSolicitudEvaluacion).subscribe({
          next: (data) => {
            this.setSolicitantes(data.institucionSolicitante?.value ?? 0);
            timer(1000).subscribe(() => {
              this.setSolicitudForm(data);
            });
          }, error: (err) => {
            console.error('Error al cargar la pantalla.', err);
            this.toastService.show('Error al cargar la pantalla.', 'error');
            this.regresar();
          }
        });
      }
    });
  }

  /**
   * Carga la solicitud de evaluación en el formulario.
   */
  private setSolicitudForm(data: ISolicitudEvaluacion) {
    this.solicitudForm = this.solicitudFormService.createSolicitudEvaluacionFormGroup(data);
    this.solicitudForm.get('institucionSolicitante')?.setValue(data.institucionSolicitante);
    let _solicitante = this.solicitantes.find(s => s.value == data.solicitante?.value);
    if (_solicitante) {
      this.solicitudForm.get('solicitante')?.setValue(_solicitante);
    }
    let _viaSolicitud = this.viasSolicitud.find(v => v.value == data.viaSolicitud?.value);
    if (_viaSolicitud) {
      this.solicitudForm.get('viaSolicitud')?.setValue(_viaSolicitud);
    }
    let _objetivoEvaluacion = this.objetivosEvaluacion.find(o => o.value == data.objetivoEvaluacion?.value);
    if (_objetivoEvaluacion) {
      this.solicitudForm.get('objetivoEvaluacion')?.setValue(_objetivoEvaluacion);
    }
    let _estadoCivil = this.estadosCiviles.find(e => e.value == data.estadoCivil?.value);
    if (_estadoCivil) {
      this.solicitudForm.get('estadoCivil')?.setValue(_estadoCivil);
    }
    let _genero = this.generos.find(g => g.value == data.genero?.value);
    if (_genero) {
      this.solicitudForm.get('genero')?.setValue(_genero);
    }
    let _puesto = this.puestos.find(p => p.value == data.puesto?.value);
    if (_puesto) {
      this.solicitudForm.get('puesto')?.setValue(_puesto);
    }
    let _nivel = this.niveles.find(n => n.value == data.nivel?.value);
    if (_nivel) {
      this.solicitudForm.get('nivel')?.setValue(_nivel);
    }
    let _unidadResponsable = this.unidadesResponsables.find(u => u.value == data.unidadResponsable?.value);
    if (_unidadResponsable) {
      this.solicitudForm.get('unidadResponsable')?.setValue(_unidadResponsable);
    }
    let _unidadAdministrativa = this.unidadesAdministrativas.find(u => u.value == data.unidadAdministrativa?.value);
    if (_unidadAdministrativa) {
      this.solicitudForm.get('unidadAdministrativa')?.setValue(_unidadAdministrativa);
    }
    let _estado = this.estados.find(e => e.value == data.localidad?.value);
    if (_estado) {
      this.solicitudForm.get('localidad')?.setValue(_estado);
    }
    let _escolaridad = this.escolaridades.find(e => e.value == data.escolaridad?.value);
    if (_escolaridad) {
      this.solicitudForm.get('escolaridad')?.setValue(_escolaridad);
    }
    let _motivoEvaluacion = this.motivosEvaluacion.find(m => m.value == data.motivoEvaluacion?.value);
    if (_motivoEvaluacion) {
      this.solicitudForm.get('motivoEvaluacion')?.setValue(_motivoEvaluacion);
    }
  }

  /**
   * Carga los catálogos necesarios para el formulario de solicitud de evaluación.
   * Se utiliza forkJoin para realizar múltiples peticiones HTTP en paralelo.
   * @returns {void}
   */
  private doLoadCatalogos():void {
    forkJoin({
      unidadesResponsables: this.catalogoEvaluacionService.getUnidadesResponsables(),
      unidadesAdministrativas: this.catalogoEvaluacionService.getUnidadesAdministrativas(),
      puestos: this.catalogoEvaluacionService.getPuestos(),
      niveles: this.catalogoEvaluacionService.getNiveles(),
      viasSolicitud: this.catalogoEvaluacionService.getViasSolicitud(),
      objetivosEvaluacion: this.catalogoEvaluacionService.getObjetivosEvaluacion(),
      estadosCiviles: this.catalogoEvaluacionService.getEstadosCiviles(),
      estados: this.catalogoEvaluacionService.getEstados(),
      generos: this.catalogoEvaluacionService.getGeneros(),
      escolaridades: this.catalogoEvaluacionService.getEscolaridades(),
      motivosEvaluacion: this.catalogoEvaluacionService.getMotivosEvaluacion(),
    }).subscribe({
      next: (data) => {
        this.viasSolicitud = data.viasSolicitud;
        this.objetivosEvaluacion = data.objetivosEvaluacion;
        this.estadosCiviles = data.estadosCiviles;
        this.estados = data.estados;
        this.puestos = data.puestos;
        this.niveles = data.niveles;
        this.unidadesResponsables = data.unidadesResponsables;
        this.generos = data.generos;
        this.escolaridades = data.escolaridades;
        this.motivosEvaluacion = data.motivosEvaluacion;
        this.unidadesAdministrativas = data.unidadesAdministrativas;
      },
      error: (err) => {
        console.error('Error al cargar los catálogos', err);
        this.toastService.show('Existe un error al tratar cargar los catálogos.', 'error');
      }
    });
  }

  public filtrarInstituciones(event: Event) {
    const texto = (event.target as HTMLInputElement).value;
    if (texto.length >=4 ) {
      this.catalogoEvaluacionService.getInstituciones(texto).subscribe(
        data => {
          this.institucionesFiltradas = data;
        });
      this.mostrarDropdown = true;
    } else {
      this.mostrarDropdown = false;
    }
  }

  // Selecciona una institución y cierra el dropdown
  public seleccionarInstitucion(institucion: ComboModel) {
    const fieldInstitucion = document.getElementById('field_institucion');
    if (fieldInstitucion) {
      (fieldInstitucion as HTMLInputElement).value = institucion.label;
    }
    this.solicitudForm.get('institucionSolicitante')?.setValue(institucion);
    this.mostrarDropdown = false;
    // llenamos el combo de solicitantes
    this.setSolicitantes(institucion.value);
  }

  private setSolicitantes(idInstitucion: number) {
    this.solicitantes 
    this.catalogoEvaluacionService.getSolicitantes(idInstitucion).subscribe({
      next: (data) => {
        this.solicitantes = data;
        if (this.solicitantes.length == 0) {
          this.toastService.show('No existe solicitante en base a la institución seleccionada', 'warning');  
        }
      }, error: (error) => {
        console.error(error)
        this.toastService.show('Existe un error al tratar de obtener al solicitante', 'error');
      }
    });
  }

  // Oculta el dropdown con un retraso para evitar que desaparezca antes de hacer clic
  ocultarDropdownConRetraso() {
    setTimeout(() => this.mostrarDropdown = false, 200);
  }

  // Optimización para iterar listas en Angular
  trackById(index: number, item: any) {
    return item.id;
  }

  /**
   * Permite realizar el guardado de la solicitud.
   */
  public enviarSolicitud() {
    if (this.esEdicion == true) {
      this.doUpdate();
    } else {
      this.doSave();
    }
  }

  private doUpdate():void {
    const solicitudEvaluacion = this.solicitudFormService.getSolicitudEvaluacion(this.solicitudForm);
    const solicitud: ISolicitudEvaluacion = { ...solicitudEvaluacion, idSolicitudEvaluacion: solicitudEvaluacion.idSolicitudEvaluacion ?? '' };
    const rfc = this.solicitudForm.get('rfc')?.value ?? '';
    this.mostrarDialogoConfirmacion().subscribe( confirmado => {
      // si el usuario confirma que si decea guardar, entonces...
      if (confirmado == true) {
        this.solicitudEvaluacionServiceService.validarSolicitudPorRfc(rfc).pipe(
          switchMap(respuesta => {
            if (respuesta == true) {
              // Si hay registros, preguntar al usuario si desea continuar
              // const msgValidacionRFC = `El RFC ${rfc} ingresado ya existe, deseas continuar?`;
              const msgValidacionRFC = `¿Confirma modificar la información del RFC ${rfc} ?`;
              return this.mostrarDialogoConfirmacionValidate(msgValidacionRFC).pipe(
                switchMap(confirmado => {
                  if (confirmado == true) {
                    return this.solicitudEvaluacionServiceService.doUpdateSolicitudEvaluacion(solicitud);
                  } else {
                    return of(null); // Se cancela la operación
                  }
                })
              );
            } else {
              // Si no hay registros, se crea la solicitud de inmediato
              return this.solicitudEvaluacionServiceService.doUpdateSolicitudEvaluacion(solicitud);
            }
          }), catchError(error => {
            console.error('Error en el proceso:', error);
            this.toastService.show('Error en en guardado!', 'error');
            return of(null);
          })
        ).subscribe(response => {
          if (response) {
            this.toastService.show('Operación exitosa!', 'success');
          } else {
            console.debug('Operación cancelada.');
          }
        });
      }
    });
  }

  /**
   * Método para guardar la solicitud de evaluación.
   * Se utiliza un observable para manejar la respuesta de la operación.
   */
  private doSave():void { 
    const solicitud = this.solicitudFormService.getSolicitudEvaluacion(this.solicitudForm);
    // Asegurar que idSolicitudEvaluacion sea null antes de llamar a doCreate
    const nuevaSolicitud: NewSolicitudEvaluacion = { ...solicitud, idSolicitudEvaluacion: null };
    const rfc = this.solicitudForm.get('rfc')?.value ?? '';
    const msg = `¿Está seguro de agregar a la persona con RFC ${rfc} ?`;
    this.mostrarDialogoConfirmacion(msg).subscribe( confirmado => {
      // si el usuario confirma que si decea guardar, entonces... 
      if (confirmado == true) {
        this.solicitudEvaluacionServiceService.validarSolicitudPorRfc(rfc).pipe(
          switchMap(resultado => {
            if (resultado == true) {
              // Si hay registros, preguntar al usuario si desea continuar
              const msgValidacionRFC = `El RFC ${rfc} ingresado ya existe, deseas continuar?`;
              return this.mostrarDialogoConfirmacionValidate(msgValidacionRFC).pipe(
                switchMap(confirmado => {
                  if (confirmado == true) {
                    return this.solicitudEvaluacionServiceService.doCreateSolicitudEvaluacion(nuevaSolicitud);
                  } else {
                    return of(null); // Se cancela la operación
                  }
                })
              );
            } else {
              // Si no hay registros, se crea la solicitud de inmediato
              return this.solicitudEvaluacionServiceService.doCreateSolicitudEvaluacion(nuevaSolicitud);
            }
          }), catchError(error => {
            console.error('Error en el proceso:', error);
            this.toastService.show('Error en en guardado!', 'error');
            return of(null);
          })
        ).subscribe({
          next: (data) => {
            if (data) {
              this.toastService.show('Operación exitosa!', 'success');
              this.solicitudFormService.doResetPartialForm(this.solicitudForm);
            }
          }, error: (error) => {
            console.warn(error);
            this.toastService.show(error.error.mensaje, 'error');
          }
        });
      }
    });
  }

  /**
   * Muestra un diálogo de confirmación con un mensaje personalizado.
   * @param msg Mensaje a mostrar en el diálogo de confirmación.
   * @returns Observable<boolean> que emite true si el usuario confirma, false si cancela.
   */
  private mostrarDialogoConfirmacion(msg: string = "¿Estás seguro de guardar la información?"): Observable<boolean> {
    return from(this.confirmDialog.confirm(msg))
  }

  /**
   * Este es para abrir el dialog de confirmación cuando esta el rfc.
   * @param msg 
   * @returns 
   */
  private mostrarDialogoConfirmacionValidate(msg: string): Observable<boolean> {
    return from(this.confirmDialogValidate.confirm(msg))
  }

  /**
   * Permite realizar inmediatamente a la pagina anterior.
   */
  public regresar() {
    this.router.navigate(['/solicitud-evaluacion']); // Redirige a una ruta específica
  }

  /**
   * Se realiza la cancelación de la solicitud de evaluación.
   * Se muestra un diálogo de confirmación antes de proceder con la cancelación.
   */
  private doCancelarSolicitud(solicitudEvaluacion: CancelacionSolicitudRequest) {
    solicitudEvaluacion.idSolicitudEvaluacion = this.idSolicitudEvaluacion;
    this.cancelacionSolicitudService.doCancelaSolicitud(solicitudEvaluacion).
    subscribe({
      next: (response) => {
        this.toastService.show('Se Cancelo la solicitud.', 'success');
        timer(1000).subscribe(() => {
          this.regresar();
        });
      },
      error: (error) => {
        console.error('Error en el proceso:', error);
        this.toastService.show('Error en en guardado!', 'error');
      }
    });
  }

  public transformToUppercase(event: Event, controlName: string) {
    const control = this.solicitudForm.get(controlName);
    if (control) {
      const uppercaseValue = control.value?.toUpperCase();
      control.setValue(uppercaseValue, { emitEvent: false }); // Evita bucles infinitos
    }
  }

  get esEdicion(): boolean {
    return this.tipoPantalla === 'UPDATE';
  }

  /**
   * Cierra el modal de cancelación.
   */
  public cerrarModal() {
    this.mostrarModal = false;
  }

  // Procesa la cancelación de la solicitud de evaluación con los datos recibidos del modal.
  public doProcesaCancelacion(solicitudEvaluacion: CancelacionSolicitudRequest) {
    const msg = '¿Estás seguro de cancelar la solicitud?';
    this.mostrarDialogoConfirmacion(msg).subscribe( confirmado => {
      if (confirmado == true) {
        this.doCancelarSolicitud(solicitudEvaluacion);
      } else {
        console.debug('Operación de cancelación cancelada por el usuario.');
      }
    });

  }

  public doViewCancelacionSolicitud() {
    this.mostrarModal = true;
  }

}
