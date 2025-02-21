import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { SolicitudFormService } from './nueva-solicitud-form.service';
import { ComboModel } from '../../commons/models/combo.model';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';

@Component({
  selector: 'app-nueva-solicitud',
  imports: [CommonModule, FormsModule, NotificacionComponent, ReactiveFormsModule],
  templateUrl: './nueva-solicitud.component.html',
  styleUrl: './nueva-solicitud.component.css'
})
export class NuevaSolicitudComponent {

  private toastService = inject(NotificacionService);
  private solicitudFormService = inject(SolicitudFormService);
  private solicitudEvaluacionServiceService = inject(SolicitudEvaluacionServiceService);

  
  public mostrarModal = false;

  // Formulario de solicitud de evaluación
  public solicitudForm = this.solicitudFormService.createSolicitudEvaluacionFormGroup();

  public instituciones: ComboModel[] = [];
  public solicitantes: ComboModel[] = [];
  public viasSolicitud: ComboModel[] = [];
  public objetivosEvaluacion: ComboModel[] = [];
  public estadosCiviles: ComboModel[] = [];

  constructor(private router: Router) {
    this.solicitudEvaluacionServiceService.getInstituciones().subscribe(data => {
      this.instituciones = data;
    });
    this.solicitudEvaluacionServiceService.getSolicitantes().subscribe(data => {
      this.solicitantes = data;
    });
    this.solicitudEvaluacionServiceService.getViasSolicitud().subscribe(data => {
      this.viasSolicitud = data;
    });
    this.solicitudEvaluacionServiceService.getObjetivosEvaluacion().subscribe(data => {
      this.objetivosEvaluacion = data;
    });
    this.solicitudEvaluacionServiceService.getEstadosCiviles().subscribe(data => {
      this.estadosCiviles = data;
    });
  }

  // Catalogos y/o servicios
  public generos = ['Masculino', 'Femenino'];
  public escolaridades = ['Primaria', 'Secundaria', 'Preparatoria', 'Licenciatura', 'Maestría', 'Doctorado'];
  public estados = ['Aguascalientes', 'Baja California', 'Campeche', 'Chiapas', 'Chihuahua', 'CDMX', 'Estado de México']; // Estados de prueba
  public motivosEvaluacion = ['Promoción', 'Reubicación', 'Evaluación anual'];
  public puestos = ['Analista', 'Coordinador', 'Gerente', 'Director'];
  public niveles = ['Nivel 1', 'Nivel 2', 'Nivel 3'];
  public unidadesResponsables = ['Recursos Humanos', 'Finanzas', 'Tecnología'];
  public unidadesAdministrativas = ['Administración', 'Logística', 'Operaciones'];

  public enviarSolicitud() {
    this.toastService.show('Operación exitosa!', 'success');
    console.log('Solicitud enviada:', this.solicitudForm.getRawValue());

    if (this.solicitudForm.invalid) {
      this.solicitudForm.markAllAsTouched(); // Marca todos los campos como "tocados" para mostrar errores
      return;
    }
  
    console.log("Formulario enviado", this.solicitudForm.value);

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
