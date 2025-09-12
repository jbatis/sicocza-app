import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { catchError, distinctUntilChanged, finalize, map, of, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { InformesPsicologicosService } from '../../services/informes-psicologicos.service';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { InformePruebaResponse, InformePsicologicoResponse } from '../../models/informe-prueba-response.model';
import { PruebaState, PruebaStore } from '../../services/prueba-store.service';
import { FaseEvaluacionEnum } from '../../../../../commons/enums/fase-evaluacion.enum';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { InformesMedicosService } from '../../services/informes-medicos.service';
import { InformesPsicotecnicosService } from '../../services/informes-psicotecnicos.service';
import { InformesToxicologicosService } from '../../services/informes-toxicologicos.service';
import { CapturaCedulaService } from '../../services/captura-cedula.service';

@Component({
  selector: 'app-informe-prueba',
  imports: [
    CommonModule, 
    FormsModule,
    NotificacionComponent],
  templateUrl: './informe-prueba.component.html',
  styleUrls: ['./informe-prueba.component.css']
})
export class InformePruebaComponent implements OnDestroy, OnInit{
  
  private destroy$ = new Subject<void>();
  public isEdicion: boolean = false;

  // Propiedades para los textareas
  public textoInforme: string = '';
  public textoConclusiones: string = '';

  // Límites de caracteres
  private readonly LIMITE_INFORME = 8000;
  private readonly LIMITE_CONCLUSIONES = 1500;

  // Identificador de la prueba (idPrueba)
  public idPrueba: number | null = null;
  public pruebaTipo: FaseEvaluacionEnum | null = null;

  private informePruebaResponse: InformePruebaResponse | null = null;

  // Contadores de caracteres restantes
  public caracteresRestantesInforme: number = this.LIMITE_INFORME;
  public caracteresRestantesConclusiones: number = this.LIMITE_CONCLUSIONES;

  // Indica si el guardado está habilitado (basado en alerta de riesgo)
  public isHabilitadoGuardar = signal(false);

  constructor(
    private pruebaStore: PruebaStore,
    private toastService: NotificacionService,
    private informesMedicosService: InformesMedicosService,
    private informesPsicotecnicosService: InformesPsicotecnicosService,
    private informesPsicologicosService: InformesPsicologicosService,
    private informesToxicologicosService: InformesToxicologicosService,
    private capturaCedulaService: CapturaCedulaService) {
    toObservable(this.pruebaStore.pruebaState)
      .pipe(
        takeUntilDestroyed(), // limpia solo al destruir el componente
        // Normaliza: solo nos interesan cambios reales de (id, prueba)
        map(s => (s && s.id != null && s.prueba ? s as PruebaState : null)),
        distinctUntilChanged((a, b) => a?.id === b?.id && a?.prueba === b?.prueba),
        switchMap(state => {
          // Sin selección válida → limpiar UI
          if (!state) {
            this.limpiarCampos();
            return of(null);
          }
          // Actualizar ID de prueba
          this.idPrueba = state.id;
          this.pruebaTipo = state.prueba;
          console.info('Cambiando a prueba:', this.idPrueba, this.pruebaTipo);
          if (this.idPrueba == null || this.pruebaTipo == null) {
            this.limpiarCampos();
            console.error('Error en el API, no se identifica la prueba a evaluar.');
            this.toastService.show('Error en el API, no se identifica la prueba a evaluar.', 'error');
          }

          // Ramificación por tipo de prueba
          if (state.prueba === FaseEvaluacionEnum.PSICOLOGICA) {
            return this.informesPsicologicosService.getInformePsicologico(this.idPrueba!)
            .pipe(
              tap(informe => this.paintInforme(informe)),
              catchError(err => {
                console.warn('Aún no está creado el informe psicológico.', err);
                this.isEdicion = false;
                // this.toast.warn('No existe informe psicológico para esta prueba');
                return of(null);
              }),
              finalize(() => (console.debug('Finalizando carga de informe psicológico')))
            );
          }

          if (state.prueba === FaseEvaluacionEnum.MEDICA) {
            return this.informesMedicosService.getInformeMedico(state.id!)
            .pipe(
              tap(informe => this.paintInforme(informe)),
              catchError(err => {
                console.warn('Aún no está creado el informe médico.', err);
                this.isEdicion = false;
                // this.toast.warn('No existe informe médico para esta prueba');
                return of(null);
              }),
              finalize(() => (console.debug('Finalizando carga de informe médico')))
            );
          }

          if (state.prueba === FaseEvaluacionEnum.PSICOTECNICA) {
            return this.informesPsicotecnicosService.getInforme(state.id!)
            .pipe(
              tap(informe => this.paintInforme(informe)),
              catchError(err => {
                console.warn('Aún no está creado el informe psicotécnico.', err);
                this.isEdicion = false;
                // this.toast.warn('No existe informe psicotécnico para esta prueba');
                return of(null);
              }),
              finalize(() => (console.debug('Finalizando carga de informe psicotécnico')))
            );
          }

          if (state.prueba === FaseEvaluacionEnum.TOXICOLOGICA) {
            return this.informesToxicologicosService.getInforme(state.id!)
            .pipe(
              tap(informe => this.paintInforme(informe)),
              catchError(err => {
                console.warn('Aún no está creado el informe toxicológico.', err);
                this.isEdicion = false;
                // this.toast.warn('No existe informe toxicológico para esta prueba');
                return of(null);
              }),
              finalize(() => (console.debug('Finalizando carga de informe toxicológico')))
            );
          }

          // Si llegamos aquí, hay id pero no un tipo soportado → limpia
          return of(null);
        })
      )
      .subscribe();
  }

  /**
   * Llena el informe y conclusiones en los textareas
   */
  private paintInforme(informe: InformePsicologicoResponse | InformePruebaResponse) {
    this.textoInforme = informe?.informe ?? '';
    this.textoConclusiones = informe?.conclusiones ?? '';
    this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
    this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
    this.isEdicion = true;
    this.informePruebaResponse = {
      id: informe.id,
      informe: informe.informe,
      conclusiones: informe.conclusiones,
      idPrueba: this.idPrueba!
    };
  }

  /**
   * Actualiza el contador de caracteres para el informe
   */
  public actualizarContadorInforme(event: any): void {
    const texto = event.target.value;
    this.caracteresRestantesInforme = this.LIMITE_INFORME - texto.length;
  }

  /**
   * Actualiza el contador de caracteres para las conclusiones
   */
  public actualizarContadorConclusiones(event: any): void {
    const texto = event.target.value;
    this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - texto.length;
  }

  /**
   * Retorna la clase CSS para el contador según los caracteres restantes
   */
  public getClaseContador(caracteresRestantes: number): string {
    if (caracteresRestantes < 100) {
      return 'text-danger fw-bold';
    } else if (caracteresRestantes < 300) {
      return 'text-warning fw-bold';
    }
    return 'text-success';
  }

  /**
   * Valida si el formulario está completo
   */
  public formularioValido(): boolean {
    return this.textoInforme.trim().length > 0 && 
           this.textoConclusiones.trim().length > 0 &&
           this.idPrueba != null;
  }

  /**
   * Limpia ambos campos de texto
   */
  public limpiarCampos(): void {
    this.informePruebaResponse = {
      id: null,
      informe: '',
      conclusiones: '',
      idPrueba: this.idPrueba!
    };
    this.textoInforme = '';
    this.textoConclusiones = '';
    this.caracteresRestantesInforme = this.LIMITE_INFORME;
    this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES;
  }

  /**
   * Guarda el informe y conclusiones
   */
  public guardarInforme(): void {
    if (this.formularioValido()) {
      this.informePruebaResponse = {
        ...this.informePruebaResponse,
        informe: this.textoInforme,
        conclusiones: this.textoConclusiones,
        idPrueba: this.idPrueba!
      };

      if (this.isEdicion) {
        // Aquí implementar la lógica de actualización
        if (this.pruebaTipo === FaseEvaluacionEnum.PSICOLOGICA) {
          this.updateInformePsicologico({
            ...this.informePruebaResponse,
            idPruebaPsicologica: this.informePruebaResponse.idPrueba
          });
        }
        if (this.pruebaTipo === FaseEvaluacionEnum.MEDICA) {
          this.updateInformeMedico(this.informePruebaResponse);
        }
        if (this.pruebaTipo === FaseEvaluacionEnum.PSICOTECNICA) {
          this.updateInformePsicotecnico(this.informePruebaResponse);
        }
        if (this.pruebaTipo === FaseEvaluacionEnum.TOXICOLOGICA) {
          this.updateInformeToxicologico(this.informePruebaResponse);
        }

      } else {
        // Aquí implementar la lógica de creación
        if (this.pruebaTipo === FaseEvaluacionEnum.PSICOLOGICA) {
          this.addInformePsicologico({
            ...this.informePruebaResponse,
            idPruebaPsicologica: this.informePruebaResponse.idPrueba
          });
        }
        if (this.pruebaTipo === FaseEvaluacionEnum.MEDICA) {
          this.addInformeMedico(this.informePruebaResponse);
        }
        if (this.pruebaTipo === FaseEvaluacionEnum.PSICOTECNICA) {
          this.addInformePsicotecnico(this.informePruebaResponse);
        }
        if (this.pruebaTipo === FaseEvaluacionEnum.TOXICOLOGICA) {
          this.addInformeToxicologico(this.informePruebaResponse);
        }
      }
    } else {
      this.toastService.show('Por favor complete todos los campos obligatorios', 'warning');
    }
  }


  private updateInformePsicologico(informePsicologicoResponse: InformePsicologicoResponse) {
    this.informesPsicologicosService.updateInformePsicologico(informePsicologicoResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          informePsicologicoResponse = response.body ? response.body : informePsicologicoResponse;
          if (informePsicologicoResponse && informePsicologicoResponse.id) {
            this.textoInforme = informePsicologicoResponse.informe;
            this.textoConclusiones = informePsicologicoResponse.conclusiones;
            this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
            this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
            this.isEdicion = true; // Mantener
            this.toastService.show('Informe psicológico actualizado exitosamente', 'success');
          }
        },
        error: (error) => {
          this.toastService.show('Error al actualizar el informe psicológico', 'error');
          console.error('Error al actualizar el informe psicológico:', error);
        }
      });
  }

  private addInformePsicologico(informePsicologicoResponse: InformePsicologicoResponse) {
    this.informesPsicologicosService.saveInformePsicologico(informePsicologicoResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          informePsicologicoResponse = response.body ? response.body : informePsicologicoResponse;
          if (informePsicologicoResponse && informePsicologicoResponse.id) {
            this.idPrueba = informePsicologicoResponse.id;
            this.textoInforme = informePsicologicoResponse.informe;
            this.textoConclusiones = informePsicologicoResponse.conclusiones;
            this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
            this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
            this.isEdicion = true; // Activar modo edición
            this.toastService.show('Informe psicológico guardado exitosamente', 'success');
          }
        },
        error: (error) => {
          this.toastService.show('Error al guardar el informe psicológico', 'error');
          console.error('Error al guardar el informe psicológico:', error);
        }
    });
  }

  private updateInformeMedico(informeMedicoResponse: InformePruebaResponse) {
    this.informesMedicosService.updateInformeMedico(informeMedicoResponse)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            informeMedicoResponse = response.body ? response.body : informeMedicoResponse;
            if (informeMedicoResponse && informeMedicoResponse.id) {
              this.textoInforme = informeMedicoResponse.informe;
              this.textoConclusiones = informeMedicoResponse.conclusiones;
              this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
              this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
              this.isEdicion = true; // Mantener
              this.toastService.show('Informe médico actualizado exitosamente', 'success');
            }
          },
          error: (error) => {
            this.toastService.show('Error al actualizar el informe médico', 'error');
            console.error('Error al actualizar el informe médico:', error);
          }
        });
  }

  private updateInformePsicotecnico(informePsicotecnicoResponse: InformePruebaResponse) {
    this.informesPsicotecnicosService.updateInforme(informePsicotecnicoResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          informePsicotecnicoResponse = response.body ? response.body : informePsicotecnicoResponse;
          if (informePsicotecnicoResponse && informePsicotecnicoResponse.id) {
            this.textoInforme = informePsicotecnicoResponse.informe;
            this.textoConclusiones = informePsicotecnicoResponse.conclusiones;
            this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
            this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
            this.isEdicion = true; // Mantener
            this.toastService.show('Informe psicotécnico actualizado exitosamente', 'success');
          }
        },
        error: (error) => {
          this.toastService.show('Error al actualizar el informe psicotécnico', 'error');
          console.error('Error al actualizar el informe psicotécnico:', error);
        }
      });
  }

  private updateInformeToxicologico(informeToxicologicoResponse: InformePruebaResponse) {
    this.informesToxicologicosService.updateInforme(informeToxicologicoResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          informeToxicologicoResponse = response.body ? response.body : informeToxicologicoResponse;
          if (informeToxicologicoResponse && informeToxicologicoResponse.id) {
            this.textoInforme = informeToxicologicoResponse.informe;
            this.textoConclusiones = informeToxicologicoResponse.conclusiones;
            this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
            this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
            this.isEdicion = true; // Mantener
            this.toastService.show('Informe toxicológico actualizado exitosamente', 'success');
          }
        },
        error: (error) => {
          this.toastService.show('Error al actualizar el informe toxicológico', 'error');
          console.error('Error al actualizar el informe toxicológico:', error);
        }
      });
  }

  private addInformeMedico(informeMedicoResponse: InformePruebaResponse) {
    this.informesMedicosService.saveInformeMedico(informeMedicoResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          informeMedicoResponse = response.body ? response.body : informeMedicoResponse;
          if (informeMedicoResponse && informeMedicoResponse.id) {
            this.informePruebaResponse = informeMedicoResponse;
            this.idPrueba = informeMedicoResponse.idPrueba;
            this.textoInforme = informeMedicoResponse.informe;
            this.textoConclusiones = informeMedicoResponse.conclusiones;
            this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
            this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
            this.isEdicion = true; // Activar modo edición
            this.toastService.show('Informe médico guardado exitosamente', 'success');
          }
        },
        error: (error) => {
          this.toastService.show('Error al guardar el informe médico', 'error');
          console.error('Error al guardar el informe médico:', error);
        }
      });
  }

  private addInformePsicotecnico(informePsicotecnicoResponse: InformePruebaResponse) {
    this.informesPsicotecnicosService.saveInforme(informePsicotecnicoResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          informePsicotecnicoResponse = response.body ? response.body : informePsicotecnicoResponse;
          if (informePsicotecnicoResponse && informePsicotecnicoResponse.id) {
            this.informePruebaResponse = informePsicotecnicoResponse;
            this.idPrueba = informePsicotecnicoResponse.idPrueba;
            this.textoInforme = informePsicotecnicoResponse.informe;
            this.textoConclusiones = informePsicotecnicoResponse.conclusiones;
            this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
            this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
            this.isEdicion = true; // Activar modo edición
            this.toastService.show('Informe psicotécnico guardado exitosamente', 'success');
          }
        },
        error: (error) => {
          this.toastService.show('Error al guardar el informe psicotécnico', 'error');
          console.error('Error al guardar el informe psicotécnico:', error);
        }
      });
  }

  private addInformeToxicologico(informeToxicologicoResponse: InformePruebaResponse) {
    this.informesToxicologicosService.saveInforme(informeToxicologicoResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          informeToxicologicoResponse = response.body ? response.body : informeToxicologicoResponse;
          if (informeToxicologicoResponse && informeToxicologicoResponse.id) {
            this.informePruebaResponse = informeToxicologicoResponse;
            this.idPrueba = informeToxicologicoResponse.idPrueba;
            this.textoInforme = informeToxicologicoResponse.informe;
            this.textoConclusiones = informeToxicologicoResponse.conclusiones;
            this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
            this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
            this.isEdicion = true; // Activar modo edición
            this.toastService.show('Informe toxicológico guardado exitosamente', 'success');
          }
        },
        error: (error) => {
          this.toastService.show('Error al guardar el informe toxicológico', 'error');
          console.error('Error al guardar el informe toxicológico:', error);
        }
      });
  }

  ngOnInit(): void {
    this.capturaCedulaService.isConfiguradaAlertaRiesgo$
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => this.isHabilitadoGuardar.set(value));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.pruebaStore.clear();
  }

}
