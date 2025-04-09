import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { SolicitudFormService } from './nueva-solicitud-form.service';
import { ComboModel } from '../../commons/models/combo.model';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { catchError, forkJoin, from, Observable, of, switchMap, tap } from 'rxjs';
import {
  FlujoSolicitudEvaluacion,
  ISolicitudEvaluacion,
  NewSolicitudEvaluacion,
} from '../solicitud-evaluacion.model';
import { ConfirmacionComponent } from '../../commons/confirmacion/confirmacion.component';


@Component({
  selector: 'app-nueva-solicitud',
  imports: [
    CommonModule,
    FormsModule,
    NotificacionComponent,
    ReactiveFormsModule,
    ConfirmacionComponent
  ],
  templateUrl: './nueva-solicitud.component.html',
  styleUrl: './nueva-solicitud.component.css',
})
export class NuevaSolicitudComponent implements OnInit {
  private toastService = inject(NotificacionService);
  private solicitudFormService = inject(SolicitudFormService);
  private solicitudEvaluacionServiceService = inject(SolicitudEvaluacionServiceService);

  public mostrarModal = false;

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  @ViewChild('confirmDialogValidate') 
  public confirmDialogValidate!: ConfirmacionComponent;

  // Formulario de solicitud de evaluación
  public solicitudForm = this.solicitudFormService.createSolicitudEvaluacionFormGroup();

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

  private tipoPantalla = 'INSERT';

  private idProceso: string | null = null;

  /**
   * Se realiza la carga de los catálogos, al inicializar el componente de forma asincrona.
   */
  public ngOnInit(): void {
    this.doLoadCatalogos();
    this.route.paramMap.subscribe(params => {
      this.idProceso = params.get('idProceso');
      if (this.idProceso) {
        this.tipoPantalla = 'UPDATE';
        this.solicitudEvaluacionServiceService.getSolicitudEvaluacion(this.idProceso).subscribe({
          next: (data) => {
            this.setSolicitudForm(data);
          },
          error: (err) => {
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
   * @param data FlujoSolicitudEvaluacion
   */
  private setSolicitudForm(data: FlujoSolicitudEvaluacion) {
    console.info('Solicitud de evaluación cargada:', data);
    this.solicitudForm = this.solicitudFormService.createSolicitudEvaluacionFormGroup(data.sp);
    this.solicitudForm.get('institucionSolicitante')?.setValue(data.sp.institucionSolicitante);
    let _solicitante = this.solicitantes.find(s => s.value == data.sp.solicitante?.value);
    if (_solicitante) {
      this.solicitudForm.get('solicitante')?.setValue(_solicitante);
    }
    let _viaSolicitud = this.viasSolicitud.find(v => v.value == data.sp.viaSolicitud?.value);
    if (_viaSolicitud) {
      console.info('Via de solicitud encontrada:', _viaSolicitud);
      this.solicitudForm.get('viaSolicitud')?.setValue(_viaSolicitud);
    }
    let _objetivoEvaluacion = this.objetivosEvaluacion.find(o => o.value == data.sp.objetivoEvaluacion?.value);
    if (_objetivoEvaluacion) {
      this.solicitudForm.get('objetivoEvaluacion')?.setValue(_objetivoEvaluacion);
    }
    let _estadoCivil = this.estadosCiviles.find(e => e.value == data.sp.estadoCivil?.value);
    if (_estadoCivil) {
      this.solicitudForm.get('estadoCivil')?.setValue(_estadoCivil);
    }
    let _genero = this.generos.find(g => g.value == data.sp.genero?.value);
    if (_genero) {
      this.solicitudForm.get('genero')?.setValue(_genero);
    }
    let _puesto = this.puestos.find(p => p.value == data.sp.puesto?.value);
    if (_puesto) {
      this.solicitudForm.get('puesto')?.setValue(_puesto);
    }
    let _nivel = this.niveles.find(n => n.value == data.sp.nivel?.value);
    if (_nivel) {
      this.solicitudForm.get('nivel')?.setValue(_nivel);
    }
    let _unidadResponsable = this.unidadesResponsables.find(u => u.value == data.sp.unidadResponsable?.value);
    if (_unidadResponsable) {
      this.solicitudForm.get('unidadResponsable')?.setValue(_unidadResponsable);
    }
    let _unidadAdministrativa = this.unidadesAdministrativas.find(u => u.value == data.sp.unidadAdministrativa?.value);
    if (_unidadAdministrativa) {
      this.solicitudForm.get('unidadAdministrativa')?.setValue(_unidadAdministrativa);
    }
    let _estado = this.estados.find(e => e.value == data.sp.localidad?.value);
    if (_estado) {
      this.solicitudForm.get('localidad')?.setValue(_estado);
    }
    let _escolaridad = this.escolaridades.find(e => e.value == data.sp.escolaridad?.value);
    if (_escolaridad) {
      this.solicitudForm.get('escolaridad')?.setValue(_escolaridad);
    }
    let _motivoEvaluacion = this.motivosEvaluacion.find(m => m.value == data.sp.motivoEvaluacion?.value);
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
      solicitantes: this.solicitudEvaluacionServiceService.getSolicitantes(),
      viasSolicitud: this.solicitudEvaluacionServiceService.getViasSolicitud(),
      objetivosEvaluacion: this.solicitudEvaluacionServiceService.getObjetivosEvaluacion(),
      estadosCiviles: this.solicitudEvaluacionServiceService.getEstadosCiviles(),
      estados: this.solicitudEvaluacionServiceService.getEstados(),
      puestos: this.solicitudEvaluacionServiceService.getPuestos(),
      niveles: this.solicitudEvaluacionServiceService.getNiveles(),
      unidadesResponsables: this.solicitudEvaluacionServiceService.getUnidadesResponsables(),
      generos: this.solicitudEvaluacionServiceService.getGeneros(),
      escolaridades: this.solicitudEvaluacionServiceService.getEscolaridades(),
      motivosEvaluacion: this.solicitudEvaluacionServiceService.getMotivosEvaluacion(),
      unidadesAdministrativas: this.solicitudEvaluacionServiceService.getUnidadesAdministrativas()
    }).subscribe({
      next: (data) => {
        this.solicitantes = data.solicitantes;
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
      }
    });
  }

  // Lista de las instituciones a buscar...
  public institucionesFiltradas: ComboModel[] = [];

  // Control de visibilidad del dropdown
  public mostrarDropdown = false;

  public filtrarInstituciones(event: Event) {
    const texto = (event.target as HTMLInputElement).value;
    if (texto.length >=4 ) {
      this.solicitudEvaluacionServiceService .getInstituciones().subscribe(
        data => {
          this.institucionesFiltradas = data.filter(
            institucion => institucion.label.toLowerCase().includes(texto.toString()));
        });
      this.mostrarDropdown = true;
    } else {
      this.mostrarDropdown = false;
    }
  }

  // Selecciona una institución y cierra el dropdown
  public seleccionarInstitucion(institucion: any) {
    const fieldInstitucion = document.getElementById('field_institucion');
    if (fieldInstitucion) {
      (fieldInstitucion as HTMLInputElement).value = institucion.label;
    }
    this.solicitudForm.get('institucionSolicitante')?.setValue(institucion);
    this.mostrarDropdown = false;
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
    const solicitud: ISolicitudEvaluacion = { ...solicitudEvaluacion, id: solicitudEvaluacion.id ?? '' };
    const rfc = this.solicitudForm.get('rfc')?.value ?? '';
    this.mostrarDialogoConfirmacion().subscribe( confirmado => {
      // si el usuario confirma que si decea guardar, entonces...
      if (confirmado == true) {
        this.solicitudEvaluacionServiceService.validarSolicitudPorRfc(rfc).pipe(
          switchMap(solicitudes => {
            if (solicitudes.length > 0) {
              // Si hay registros, preguntar al usuario si desea continuar
              const msgValidacionRFC = `El RFC ${rfc} ingresado ya existe, deseas continuar?`;
              return this.mostrarDialogoConfirmacionValidate(msgValidacionRFC).pipe(
                switchMap(confirmado => {
                  if (confirmado == true) {
                    return this.solicitudEvaluacionServiceService.doUpdate(solicitud, this.idProceso);
                  } else {
                    return of(null); // Se cancela la operación
                  }
                })
              );
            } else {
              // Si no hay registros, se crea la solicitud de inmediato
              return this.solicitudEvaluacionServiceService.doUpdate(solicitud, this.idProceso);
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
            console.log('Operación cancelada.');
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
    // Asegurar que id sea null antes de llamar a doCreate
    const nuevaSolicitud: NewSolicitudEvaluacion = { ...solicitud, id: null };
    const rfc = this.solicitudForm.get('rfc')?.value ?? '';
    this.mostrarDialogoConfirmacion().subscribe( confirmado => {
      // si el usuario confirma que si decea guardar, entonces... 
      if (confirmado == true) {
        this.solicitudEvaluacionServiceService.validarSolicitudPorRfc(rfc).pipe(
          switchMap(solicitudes => {
            if (solicitudes.length > 0) {
              // Si hay registros, preguntar al usuario si desea continuar
              const msgValidacionRFC = `El RFC ${rfc} ingresado ya existe, deseas continuar?`;
              return this.mostrarDialogoConfirmacionValidate(msgValidacionRFC).pipe(
                switchMap(confirmado => {
                  if (confirmado == true) {
                    return this.solicitudEvaluacionServiceService.doCreate(nuevaSolicitud);
                  } else {
                    return of(null); // Se cancela la operación
                  }
                })
              );
            } else {
              // Si no hay registros, se crea la solicitud de inmediato
              return this.solicitudEvaluacionServiceService.doCreate(nuevaSolicitud);
            }
          }), catchError(error => {
            console.error('Error en el proceso:', error);
            this.toastService.show('Error en en guardado!', 'error');
            return of(null);
          })
        ).subscribe(response => {
          if (response) {
            this.toastService.show('Operación exitosa!', 'success');
            this.solicitudFormService.doResetPartialForm(this.solicitudForm);
          } else {
            console.log('Operación cancelada.');
          }
        });
      }
    });
  }

  // Muestra un diálogo de confirmación y devuelve un Observable<boolean>
  private mostrarDialogoConfirmacion(): Observable<boolean> {
    const msg = "¿Estás seguro de guardar la programación?";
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

  public doCancelarSolicitudu() {
    console.info('Cancelando solicitud...');
    this.regresar();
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
}
