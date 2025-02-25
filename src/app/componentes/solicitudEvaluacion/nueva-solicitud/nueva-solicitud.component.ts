import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { SolicitudFormService } from './nueva-solicitud-form.service';
import { ComboModel } from '../../commons/models/combo.model';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { finalize, Observable } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import {
  ISolicitudEvaluacion,
  ResponseSolictudEvaluacion,
} from '../solicitud-evaluacion.model';

// import { SpinnerComponent } from '../../commons/spinner/spinner.component';

@Component({
  selector: 'app-nueva-solicitud',
  imports: [
    CommonModule,
    FormsModule,
    NotificacionComponent,
    ReactiveFormsModule,
    // SpinnerComponent,
  ],
  templateUrl: './nueva-solicitud.component.html',
  styleUrl: './nueva-solicitud.component.css',
})
export class NuevaSolicitudComponent {
  // @ViewChild('spinner', { static: true }) public spinner!: SpinnerComponent;
  private toastService = inject(NotificacionService);
  private solicitudFormService = inject(SolicitudFormService);
  private solicitudEvaluacionServiceService = inject(
    SolicitudEvaluacionServiceService
  );

  public mostrarModal = false;

  // Formulario de solicitud de evaluación
  public solicitudForm =
    this.solicitudFormService.createSolicitudEvaluacionFormGroup();

  public instituciones: ComboModel[] = [];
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
  constructor(private router: Router) {
    this.solicitudEvaluacionServiceService
      .getInstituciones()
      .subscribe((data) => {
        this.instituciones = data;
      });
    this.solicitudEvaluacionServiceService
      .getSolicitantes()
      .subscribe((data) => {
        this.solicitantes = data;
      });
    this.solicitudEvaluacionServiceService
      .getViasSolicitud()
      .subscribe((data) => {
        this.viasSolicitud = data;
      });
    this.solicitudEvaluacionServiceService
      .getObjetivosEvaluacion()
      .subscribe((data) => {
        this.objetivosEvaluacion = data;
      });
    this.solicitudEvaluacionServiceService
      .getEstadosCiviles()
      .subscribe((data) => {
        this.estadosCiviles = data;
      });
    this.solicitudEvaluacionServiceService.getEstados().subscribe((data) => {
      this.estados = data;
    });
    this.solicitudEvaluacionServiceService.getPuestos().subscribe((data) => {
      this.puestos = data;
    });
    this.solicitudEvaluacionServiceService.getNiveles().subscribe((data) => {
      this.niveles = data;
    });
    this.solicitudEvaluacionServiceService
      .getUnidadesResponsables()
      .subscribe((data) => {
        this.unidadesResponsables = data;
      });
  }

  // Catalogos y/o servicios

  public enviarSolicitud() {
    // this.spinner.mostrar();
    const solicitud = this.solicitudFormService.getSolicitudEvaluacion(
      this.solicitudForm
    );
    if (solicitud.id == null) {
      this.subscribeToSaveResponse(
        this.solicitudEvaluacionServiceService.doCreate(solicitud)
      );
      // this.spinner.ocultar();
    } else {
      // this.spinner.ocultar();
    }
    this.mostrarModal = true;

    /*
    console.log('Solicitud enviada:', this.solicitudForm.getRawValue());
    if (this.solicitudForm.invalid) {
      this.solicitudForm.markAllAsTouched(); // Marca todos los campos como "tocados" para mostrar errores
      return;
    } */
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
