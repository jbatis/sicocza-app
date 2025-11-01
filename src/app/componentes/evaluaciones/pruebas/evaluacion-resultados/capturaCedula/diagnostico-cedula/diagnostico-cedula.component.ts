import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComboModel } from '../../../../../commons/models/combo.model';
import { DiagnosticoPruebaService } from '../../services/diagnostico-prueba.service';
import { FaseEvaluacionEnum, PruebaEnum } from '../../../../../commons/enums/fase-evaluacion.enum';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { catchError, distinctUntilChanged, EMPTY, map, of, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { DiagnosticoResponse } from '../../models/diagnostico.models';
import { PruebaState, PruebaStore } from '../../services/prueba-store.service';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { CapturaCedulaService } from '../../services/captura-cedula.service';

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
  selector: 'app-diagnostico-cedula',
  imports: [CommonModule, FormsModule, NotificacionComponent],
  templateUrl: './diagnostico-cedula.component.html',
  styleUrl: './diagnostico-cedula.component.css'
})
export class DiagnosticoCedulaComponent implements OnInit, OnDestroy {

  // services
  private readonly diagnosticoSrv = inject(DiagnosticoPruebaService);
  private readonly toastService = inject (NotificacionService);
  private pruebaStore = inject(PruebaStore)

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

  // ID de la prueba actual
  public idPrueba: number | null = null;
  // Nombre de la prueba actual
  public nombrePrueba: FaseEvaluacionEnum | null = null;

  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  constructor(private capturaCedulaService: CapturaCedulaService) {
    toObservable(this.pruebaStore.pruebaState)
      .pipe(
        takeUntilDestroyed(),
        map(s => (s && s.id != null && s.prueba ? s as PruebaState : null)),
        distinctUntilChanged(),
        switchMap(prueba => {
          if (prueba == null) {
            this.idPrueba = null;
            return EMPTY; // nada que pedir
          }
          this.idPrueba = prueba.id;
          this.nombrePrueba = prueba.prueba;
          if (this.idPrueba == null) {
            return EMPTY;
          }
          return this.diagnosticoSrv.getDiagnosticoByPruebaId(this.nombrePrueba, this.idPrueba)
          .pipe(
            tap((diagnostico: DiagnosticoResponse) => this.doCargarDiagnostico(diagnostico)),
            catchError(err => {
              console.error('Error al obtener diagnóstico por ID de prueba psicológica:', err);
              this.toastService.show('Error al cargar diagnóstico. ', 'error');
              return of(null);
            })
          );
        })
      )
      .subscribe();
  }

  /**
   * Inicializa el componente y carga el diagnóstico si existe 
   */
  ngOnInit(): void {
    // Inicializar con elemento por defecto en cada lista
    this.agregarCriterio();
    this.agregarRecomendacion();
    this.capturaCedulaService.isConfiguradaAlertaRiesgo$
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => this.isHabilitadoGuardar.set(value));
  }

  /**
   * Carga el diagnóstico si existe
   * @param diagnostico Diagnóstico obtenido de la API
   */
  private doCargarDiagnostico(diagnostico: DiagnosticoResponse): void {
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
    } else {
      console.debug('No se encontró diagnóstico para la prueba psicológica con ID:', this.idPrueba);
    }
  }

  /**
   * Agrega un nuevo criterio a la lista
   */
  public agregarCriterio(): void {
    this.listaCriterios.push({
      criterioGeneral: '',
      criterioEspecifico: '',
      minutoHallazgo: ''
    });
  }

  /**
   * Elimina un criterio de la lista
   */
  public eliminarCriterio(index: number): void {
    if (this.listaCriterios.length > 1) {
      this.listaCriterios.splice(index, 1);
    } else {
      this.toastService.show('Debe mantener al menos un criterio en la lista', 'warning');
    }
  }

  /**
   * Agrega una nueva recomendación a la lista
   */
  public agregarRecomendacion(): void {
    this.listaRecomendaciones.push({
      recomendacion: ''
    });
  }

  /**
   * Elimina una recomendación de la lista
   */
  public eliminarRecomendacion(index: number): void {
    if (this.listaRecomendaciones.length > 1) {
      this.listaRecomendaciones.splice(index, 1);
    } else {
      this.toastService.show('Debe mantener al menos una recomendación en la lista', 'warning');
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

  /**
   * Guarda el diagnóstico
   */
  public guardarDiagnostico(): void {
    if (this.idPrueba && this.idPrueba != null) {
      if (this.formularioValido()) {
      // persistimos la prueba.
      this.diagnosticoSrv.saveFromUI({
          id: this.diagnosticoId ?? null,
          idPrueba: this.idPrueba,
          riesgoSeleccionado: this.riesgoSeleccionado,
          listaCriterios: this.listaCriterios,
          listaRecomendaciones: this.listaRecomendaciones,
          prueba: this.nombrePrueba
        })
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (resp) => {
            this.doCargarDiagnostico(resp);
            console.log('Diagnóstico guardado:', resp);
            this.diagnosticoId = resp.id; // guarda el id para futuras actualizaciones
            this.toastService.show('Diagnóstico guardado exitosamente', 'success');
          },
          error: (e) => {
            console.error('Error al guardar diagnóstico', e);
            this.toastService.show('Ocurrió un error al guardar. ' + (e?.message || ''), 'error');
          }
        });

      } else {
        this.toastService.show("Por favor complete todos los campos obligatorios y verifique el formato de los minutos (MM:SS)", "warning");
      }
    }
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
    this.pruebaStore.clear();
    this.idPrueba = null;
    this.diagnosticoId = null;
    this.listaCriterios = [];
    this.listaRecomendaciones = [];
    this.riesgoSeleccionado = '';
  }

}
