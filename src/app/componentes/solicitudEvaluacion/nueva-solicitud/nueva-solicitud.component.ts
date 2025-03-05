import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { SolicitudFormService } from './nueva-solicitud-form.service';
import { ComboModel } from '../../commons/models/combo.model';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { finalize, forkJoin, Observable } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import {
  ISolicitudEvaluacion,
  ResponseSolictudEvaluacion,
} from '../solicitud-evaluacion.model';


@Component({
  selector: 'app-nueva-solicitud',
  imports: [
    CommonModule,
    FormsModule,
    NotificacionComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './nueva-solicitud.component.html',
  styleUrl: './nueva-solicitud.component.css',
})
export class NuevaSolicitudComponent implements OnInit {
  private toastService = inject(NotificacionService);
  private solicitudFormService = inject(SolicitudFormService);
  private solicitudEvaluacionServiceService = inject(
    SolicitudEvaluacionServiceService
  );

  public mostrarModal = false;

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

  public enviarSolicitud() {
    // this.spinner.mostrar();
    const solicitud = this.solicitudFormService.getSolicitudEvaluacion(this.solicitudForm);
    if (solicitud.id == null) {
      this.subscribeToSaveResponse(this.solicitudEvaluacionServiceService.doCreate(solicitud));
    } else {
    }
    this.mostrarModal = true;
  }

  protected subscribeToSaveResponse(
    result: Observable<HttpResponse<ResponseSolictudEvaluacion>>
  ): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: (response) => this.onSaveSuccess(response),
      error: (e) => this.onSaveError(e),
    });
  }

  protected onSaveSuccess(
    response: HttpResponse<ResponseSolictudEvaluacion>
  ): void {
    console.log('Operación exitosa, para ID', response.body?.id);
    console.log('Operación exitosa, para la data', response.body?.sp);
    const idProceso = response.body?.id;
    this.solicitudEvaluacionServiceService
      .getEstatusTask(idProceso)
      .subscribe((data) => {
        console.log('Estatus de la tarea body:', data[0].id);
      });

    this.toastService.show('Operación exitosa!', 'success');
  }

  protected onSaveError(error: any): void {
    console.error('Error en el guardado:', error);
    this.toastService.show('Error en en guardado!', 'error');
  }

  protected onSaveFinalize(): void {
    //this.isSaving = false;
    this.solicitudFormService.doResetPartialForm(this.solicitudForm);
  }

  regresar() {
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
