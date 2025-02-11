import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';

@Component({
  selector: 'app-nueva-solicitud',
  imports: [CommonModule, FormsModule, NotificacionComponent],
  templateUrl: './nueva-solicitud.component.html',
  styleUrl: './nueva-solicitud.component.css'
})
export class NuevaSolicitudComponent {

  private toastService = inject(NotificacionService);

  mostrarModal = false;
  datosFormulario: any = null;

  constructor(private router: Router) {}

  // Catalogos y/o servicios
  public estadosCiviles = ['Soltero', 'Casado', 'Divorciado', 'Viudo'];
  public generos = ['Masculino', 'Femenino', 'Otro'];
  public escolaridades = ['Primaria', 'Secundaria', 'Preparatoria', 'Licenciatura', 'Maestría', 'Doctorado'];
  public estados = ['Aguascalientes', 'Baja California', 'Campeche', 'Chiapas', 'Chihuahua', 'CDMX', 'Estado de México']; // Estados de prueba
  public motivosEvaluacion = ['Promoción', 'Reubicación', 'Evaluación anual'];
  public puestos = ['Analista', 'Coordinador', 'Gerente', 'Director'];
  public niveles = ['Nivel 1', 'Nivel 2', 'Nivel 3'];
  public unidadesResponsables = ['Recursos Humanos', 'Finanzas', 'Tecnología'];
  public unidadesAdministrativas = ['Administración', 'Logística', 'Operaciones'];
  public instituciones = ['Universidad Nacional', 'Instituto Tecnológico', 'Colegio de Ciencias'];
  public solicitantes = ['Juan Pérez', 'María González', 'Carlos Ramírez'];
  public viasSolicitud = ['Correo Electrónico', 'Presencial', 'Plataforma Web'];
  public objetivosEvaluacion = ['Certificación', 'Calidad Académica', 'Acreditación'];

  public solicitud = {
    institucion: '',
    solicitante: '',
    viaSolicitud: '',
    numeroDocumento: '',
    fechaSolicitud: new Date().toISOString().split('T')[0], // Fecha actual
    objetivoEvaluacion: '',

    rfc: '',
    curp: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    nombre: '',
    edad: null,
    estadoCivil: '',
    genero: '',
    escolaridad: '',
    localidad: '',
    fechaIngreso: new Date().toISOString().split('T')[0], // Fecha actual,
    motivoEvaluacion: '',
    puesto: '',
    nivel: '',
    unidadResponsable: '',
    unidadAdministrativa: '',
    funciones: ''
  };

  public enviarSolicitud() {
    this.toastService.show('Operación exitosa!', 'success');
    console.log('Solicitud enviada:', this.solicitud);
  }

  regresar() {
    this.router.navigate(['/solicitud-evaluacion']); // 🔹 Redirige a una ruta específica
  }



}
