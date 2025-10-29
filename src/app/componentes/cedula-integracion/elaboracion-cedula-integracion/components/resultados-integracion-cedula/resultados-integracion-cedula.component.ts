import { Component, inject, Input, input, OnChanges, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { NotificacionComponent } from '../../../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../../../commons/notificacion/notificacion.service';
import { ComboModel } from '../../../../commons/models/combo.model';
import { DiagnosticoResponse } from '../../../../evaluaciones/pruebas/evaluacion-resultados/models/diagnostico.models';
import { IntegracionDetalleService } from '../../../service/integracion.detalle.service';
import { buildDiagnosticoDTOFromUI, buildUIFromDiagnosticoDTO } from '../../../models/diagnostico-integracion.mappers';

// Interface para Criterios
interface CriterioItem {
  criterioGeneral: number | '';
  criterioEspecifico: number | '';
  minutoHallazgo: string;
}

// Interface para Recomendaciones
interface RecomendacionItem {
  recomendacion: number | '';
}

@Component({
  selector: 'app-resultados-integracion-cedula',
  standalone: true,
  imports: [CommonModule, FormsModule, NotificacionComponent],
  templateUrl: './resultados-integracion-cedula.component.html',
  styleUrl: './resultados-integracion-cedula.component.css',
})
export class ResultadosIntegracionCedulaComponent implements OnInit, OnChanges, OnDestroy {

  // services
  private readonly toastService = inject (NotificacionService);
  private readonly api = inject(IntegracionDetalleService);

  // Si ya tuvieras un diagnóstico existente:
  public diagnosticoId?: number | null = null;

  // Listas dinámicas
  public listaCriterios: CriterioItem[] = [];
  public listaRecomendaciones: RecomendacionItem[] = [];

  // Riesgo seleccionado
  public riesgoSeleccionado: number | '' = '';

  // Opciones para los selects
  public criteriosGenerales: ComboModel[] = [
    { value: 1, label: 'Criterio General - Aptitud Psicológica' },
    { value: 2, label: 'Criterio General - Estabilidad Emocional' },
    { value: 3, label: 'Criterio General - Competencias Técnicas' }
  ];

  public criteriosEspecificos: ComboModel[] = [
    { value: 1, label: 'Criterio Específico - Manejo de Estrés' },
    { value: 2, label: 'Criterio Específico - Trabajo en Equipo' },
    { value: 3, label: 'Criterio Específico - Liderazgo' }
  ];

  public recomendaciones: ComboModel[] = [
    { value: 1, label: 'Recomendación - Apto para el puesto' },
    { value: 2, label: 'Recomendación - Apto con observaciones' },
    { value: 3, label: 'Recomendación - No apto para el puesto' }
  ];

  public opcionesRiesgo: ComboModel[] = [
    { value: 1, label: 'Bajo' },
    { value: 2, label: 'Medio' },
    { value: 3, label: 'Alto' }
  ];

  private destroy$ = new Subject<void>();

  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  @Input({ required: true }) 
  public idIntegracionCedula!: number | null;

  constructor() {

  }

  ngOnChanges(): void {
    this.cargarDiagnostico();
  }


  private cargarDiagnostico(): void {
    if (!this.idIntegracionCedula) {
      this.toastService.show('El identificador de integración de cédula es requerido', 'error');
      return;
    }
    this.api.getByIntegracionDetalle(this.idIntegracionCedula)
    .subscribe({
      next: (diagnostico) => {
        if (diagnostico) {
          const { riesgoSeleccionado, criteriosUI, recomendacionesUI } = buildUIFromDiagnosticoDTO(diagnostico);
          this.riesgoSeleccionado = riesgoSeleccionado;
          this.listaCriterios = criteriosUI.length ? criteriosUI : this.listaCriterios;
          this.listaRecomendaciones = recomendacionesUI.length ? recomendacionesUI : this.listaRecomendaciones;
          this.isHabilitadoGuardar.set(this.formularioValido());
          /* console.log('Diagnóstico cargado:', diagnostico);
          this.toastService.show('Diagnóstico cargado exitosamente', 'success'); */
        } /* else {
          this.toastService.show('No se encontró un diagnóstico para esta integración de cédula', 'success');
        } */
      },
      error: (e) => {
        console.error('Error al cargar diagnóstico', e);
        this.toastService.show('Ocurrió un error al cargar el diagnóstico. ' + (e?.message || ''), 'error'); 
      }
    }
    );
  }

  /**
   * Inicializa el componente y carga el diagnóstico si existe 
   */
  ngOnInit(): void {
    // Inicializar con elemento por defecto en cada lista
    this.agregarCriterio();
    this.agregarRecomendacion();
    this.actualizarHabilitadoGuardar();
  }

  private actualizarHabilitadoGuardar(): void {
    this.isHabilitadoGuardar.set(this.formularioValido());
  }

  /**
   * Carga el diagnóstico si existe
   * @param diagnostico Diagnóstico obtenido de la API
   */
  /* private doCargarDiagnostico(diagnostico: DiagnosticoResponse): void {
    if (diagnostico) {
      this.diagnosticoId = diagnostico.id;
      this.riesgoSeleccionado = diagnostico.nivelRiesgoId;
      this.listaCriterios = diagnostico.criterios.map(criterio => ({
        criterioGeneral: this.encontrarOpcionPorValue(this.criteriosGenerales, criterio.criterioGeneralId)?.value || '',
        criterioEspecifico: this.encontrarOpcionPorValue(this.criteriosEspecificos, criterio.criterioEspecificoId)?.value || '',
        minutoHallazgo: criterio.minutoHallazgo
      }));
      this.listaRecomendaciones = diagnostico.recomendaciones.map(recomendacion => ({
        recomendacion: this.encontrarOpcionPorValue(this.recomendaciones, recomendacion.recomendacionId)?.value || ''
      }));
    } 
  } */

  /**
   * Agrega un nuevo criterio a la lista
   */
  public agregarCriterio(): void {
    this.listaCriterios.push({
      criterioGeneral: '',
      criterioEspecifico: '',
      minutoHallazgo: ''
    });
    this.actualizarHabilitadoGuardar();
  }

  /**
   * Elimina un criterio de la lista
   */
  public eliminarCriterio(index: number): void {
    if (this.listaCriterios.length > 1) {
      this.listaCriterios.splice(index, 1);
      this.actualizarHabilitadoGuardar();
    } else {
      alert('Debe mantener al menos un criterio en la lista');
    }
  }

  /**
   * Agrega una nueva recomendación a la lista
   */
  public agregarRecomendacion(): void {
    this.listaRecomendaciones.push({
      recomendacion: ''
    });
    this.actualizarHabilitadoGuardar();
  }

  /**
   * Elimina una recomendación de la lista
   */
  public eliminarRecomendacion(index: number): void {
    if (this.listaRecomendaciones.length > 1) {
      this.listaRecomendaciones.splice(index, 1);
      this.actualizarHabilitadoGuardar();
    } else {
      alert('Debe mantener al menos una recomendación en la lista');
    }
  }

  /**
   * Formatea el input de minutos para mantener formato MM:SS
   */
  public formatearMinutos(event: any, index: number): void {
    let valor = event.target.value.replace(/[^0-9:]/g, '');
    
    // Eliminar múltiples dos puntos
    valor = valor.replace(/:+/g, ':');
    
    // Si no hay dos puntos y tiene más de 2 caracteres, agregar dos puntos
    if (!valor.includes(':') && valor.length > 2) {
      valor = valor.substring(0, 2) + ':' + valor.substring(2);
    }
    
    // Limitar a formato MM:SS
    if (valor.length > 5) {
      valor = valor.substring(0, 5);
    }
    
    // Validar rangos
    const partes = valor.split(':');
    if (partes.length === 2) {
      let minutos = parseInt(partes[0]) || 0;
      let segundos = parseInt(partes[1]) || 0;
      
      // Limitar minutos a 59
      if (minutos > 59) minutos = 59;
      // Limitar segundos a 59
      if (segundos > 59) segundos = 59;
      
      valor = String(minutos).padStart(2, '0') + ':' + String(segundos).padStart(2, '0');
    }
    
    this.listaCriterios[index].minutoHallazgo = valor;
    event.target.value = valor;
    this.actualizarHabilitadoGuardar();
  }

  /**
   * Valida que el formulario esté completo
   */
  public formularioValido(): boolean {
    // Validar criterios
    const criteriosValidos = this.listaCriterios.every(criterio => 
      criterio.criterioGeneral !== '' && 
      criterio.criterioEspecifico !== '' && 
      criterio.minutoHallazgo.trim() !== '' &&
      /^[0-5]?[0-9]:[0-5][0-9]$/.test(criterio.minutoHallazgo)
    );

    // Validar recomendaciones
    const recomendacionesValidas = this.listaRecomendaciones.every(recomendacion => 
      recomendacion.recomendacion !== ''
    );

    // Validar riesgo
    const riesgoValido = this.riesgoSeleccionado !== '';

    return criteriosValidos && recomendacionesValidas && riesgoValido &&
           this.listaCriterios.length > 0 && this.listaRecomendaciones.length > 0;
  }

  /**
   * Limpia todo el formulario
   */
  public limpiarFormulario(): void {
    this.listaCriterios = [];
    this.listaRecomendaciones = [];
    this.riesgoSeleccionado = '';
    // Agregar elementos por defecto
    this.agregarCriterio();
    this.agregarRecomendacion();
  }

  public guardarDiagnostico(): void {
    if (!this.formularioValido()) {
      this.toastService.show('Complete todos los campos obligatorios.', 'warning');
      return;
    }

    const body = buildDiagnosticoDTOFromUI(
      this.riesgoSeleccionado,
      this.listaCriterios,
      this.listaRecomendaciones,
      this.criteriosGenerales,
      this.criteriosEspecificos,
      this.recomendaciones
    );

    this.api.upsert(this.idIntegracionCedula, body).subscribe({
      next: (resp) => {
        this.toastService.show('Diagnóstico guardado exitosamente', 'success');
        // Si quieres refrescar la pantalla con lo que vino del backend (IDs, etc.)
        const loaded = buildUIFromDiagnosticoDTO(resp);
        this.riesgoSeleccionado = loaded.riesgoSeleccionado;
        this.listaCriterios = loaded.criteriosUI;
        this.listaRecomendaciones = loaded.recomendacionesUI;
        this.isHabilitadoGuardar.set(this.formularioValido());
      },
      error: (e) => {
        this.toastService.show('Ocurrió un error al guardar: ' + (e?.error?.message || e.message), 'error');
      }
    });
  } 

/**
 * Encuentra una opción en un array de ComboModel por su value
 */
private encontrarOpcionPorValue(opciones: ComboModel[], value: any): ComboModel | null {
  return opciones.find(opcion => opcion.value === value) || null;
}

  /**
   * Limpia los criterios y recomendaciones
   */
  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.diagnosticoId = null;
    this.listaCriterios = [];
    this.listaRecomendaciones = [];
    this.riesgoSeleccionado = '';
  }

  public onCriterioGeneralChange(): void { this.actualizarHabilitadoGuardar(); }
  public onCriterioEspecificoChange(): void { this.actualizarHabilitadoGuardar(); }
  public onMinutoChange(): void { this.actualizarHabilitadoGuardar(); }
  public onRecomendacionChange(): void { this.actualizarHabilitadoGuardar(); }
  public onRiesgoChange(): void { this.actualizarHabilitadoGuardar(); }

}
