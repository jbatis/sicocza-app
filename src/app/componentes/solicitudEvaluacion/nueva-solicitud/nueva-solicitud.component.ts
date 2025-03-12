import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { SolicitudFormService } from './nueva-solicitud-form.service';
import { ComboModel } from '../../commons/models/combo.model';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { catchError, finalize, forkJoin, from, Observable, of, switchMap, tap } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import {
  ISolicitudEvaluacion,
  NewSolicitudEvaluacion,
  ResponseSolictudEvaluacion,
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
  public generos: ComboModel[] = [
    { value: 1, label: 'Masculino' },
    { value: 2, label: 'Femenino' },
  ];
  public escolaridades: ComboModel[] = [
    { value: 1, label: 'Primaria' },
    { value: 2, label: 'Secundaria' },
    { value: 3, label: 'Bachillerato o equivalente' },
    { value: 4, label: 'Licenciatura' },
    { value: 5, label: 'Maestría' },
    { value: 6, label: 'Doctorado' },
  ];
  public motivosEvaluacion: ComboModel[] = [
    { value: 1, label: 'Nuevo ingreso' },
    { value: 2, label: 'Reingreso' },
    { value: 3, label: 'Permanencia' },
    { value: 4, label: 'Vigencia' },
  ];
  public unidadesAdministrativas: ComboModel[] = [
    { value: 1, label: 'Unidad Administrativa 1' },
    { value: 2, label: 'Unidad Administrativa 2' },
    { value: 3, label: 'Unidad Administrativa 3' },
    { value: 4, label: 'Unidad Administrativa 4' },
  ];

  /**
   * Constructor
   * @param router
   */
  constructor(private router: Router) { }

  /**
   * Se realiza la carga de los catálogos, al inicializar el componente de forma asincrona.
   */
  public ngOnInit(): void {
    forkJoin({
      solicitantes: this.solicitudEvaluacionServiceService.getSolicitantes(),
      viasSolicitud: this.solicitudEvaluacionServiceService.getViasSolicitud(),
      objetivosEvaluacion: this.solicitudEvaluacionServiceService.getObjetivosEvaluacion(),
      estadosCiviles: this.solicitudEvaluacionServiceService.getEstadosCiviles(),
      estados: this.solicitudEvaluacionServiceService.getEstados(),
      puestos: this.solicitudEvaluacionServiceService.getPuestos(),
      niveles: this.solicitudEvaluacionServiceService.getNiveles(),
      unidadesResponsables: this.solicitudEvaluacionServiceService.getUnidadesResponsables()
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
      this.solicitudEvaluacionServiceService
      .getInstituciones()
      .subscribe((data) => {
        this.institucionesFiltradas = data.filter(institucion =>
          institucion.label.toLowerCase().includes(texto.toString())
        );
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
          }),
          catchError(error => {
            console.error('Error en el proceso:', error);
            this.toastService.show('Error en en guardado!', 'error');
            return of(null);
          })
        ).subscribe(response => {
          if (response) {
            console.log('Solicitud creada:', response);
            this.toastService.show('Operación exitosa!', 'success');
            this.solicitudFormService.doResetPartialForm(this.solicitudForm);
          } else {
            console.log('Operación cancelada.');
          }
        });
      }
    })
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

  public transformToUppercase(event: Event, controlName: string) {
    const control = this.solicitudForm.get(controlName);
    if (control) {
      const uppercaseValue = control.value?.toUpperCase();
      control.setValue(uppercaseValue, { emitEvent: false }); // Evita bucles infinitos
    }
  }

}
