import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PruebaPsicologicaService } from '../../services/prueba-psicologica.service';
import { Subject, takeUntil } from 'rxjs';
import { InformesPsicologicosService } from '../../services/informes-psicologicos.service';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';
import { NotificacionComponent } from '../../../../../commons/notificacion/notificacion.component';
import { InformePsicologicoResponse } from '../../models/informe-psicologico-response.model';

@Component({
  selector: 'app-informe-prueba',
  imports: [
    CommonModule, 
    FormsModule,
    NotificacionComponent],
  templateUrl: './informe-prueba.component.html',
  styleUrl: './informe-prueba.component.css'
})
export class InformePruebaComponent implements OnDestroy, OnInit {
  
  private destroy$ = new Subject<void>();
  public isEdicion: boolean = false;

  // Propiedades para los textareas
  public textoInforme: string = '';
  public textoConclusiones: string = '';

  // Límites de caracteres
  private readonly LIMITE_INFORME = 8000;
  private readonly LIMITE_CONCLUSIONES = 1500;

  public idPruebaPsicologica: number | null = null;
  private informePsicologicoResponse: InformePsicologicoResponse | null = null;

  // Contadores de caracteres restantes
  public caracteresRestantesInforme: number = this.LIMITE_INFORME;
  public caracteresRestantesConclusiones: number = this.LIMITE_CONCLUSIONES;

  constructor(
    public toastService: NotificacionService,
    private informesPsicologicosService: InformesPsicologicosService,
    private pruebaPsicologicaService: PruebaPsicologicaService) {
  }


  ngOnInit(): void {
    this.limpiarCampos(); // Limpiar campos al iniciar
    this.isEdicion = false; // Inicialmente no está en modo edición
    this.pruebaPsicologicaService.doCambioPruebaPsicologica$.pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (data) => {
        this.idPruebaPsicologica = data.idPruebaPsicologica;
        if (this.idPruebaPsicologica) {
          this.informesPsicologicosService.getInformePsicologico(this.idPruebaPsicologica).pipe(
            takeUntil(this.destroy$)
          ).subscribe({
            next: (informe) => {
              this.textoInforme = informe.informe;
              this.textoConclusiones = informe.conclusiones;
              this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
              this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
              this.isEdicion = true; // Activar modo edición si se obtuvo un informe
              this.informePsicologicoResponse = informe;
            },
            error: (error) => {
              console.warn('Aun no esta creado el informe.', error);
              this.isEdicion = false; // Desactivar modo edición si no se pudo obtener el informe
            }
          });
        } else {
          this.isEdicion = false; // Desactivar modo edición si no hay ID de prueba
        }
      },
      error: (error) => {
        console.debug('Error al obtener el ID de la prueba psicológica:', error);
      }
    });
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
           this.textoConclusiones.trim().length > 0;
  }

  /**
   * Limpia ambos campos de texto
   */
  public limpiarCampos(): void {
    this.informePsicologicoResponse = {
      id: null,
      informe: '',
      conclusiones: '',
      idPruebaPsicologica: this.idPruebaPsicologica || 0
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
      this.informePsicologicoResponse = {
        ...this.informePsicologicoResponse,
        informe: this.textoInforme,
        conclusiones: this.textoConclusiones,
        idPruebaPsicologica: this.idPruebaPsicologica!
      };

      if (this.isEdicion) {
        // Aquí implementar la lógica de actualización
        this.informesPsicologicosService.updateInformePsicologico(this.informePsicologicoResponse)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            this.informePsicologicoResponse = response.body;
            if (this.informePsicologicoResponse && this.informePsicologicoResponse.id) {
              this.textoInforme = this.informePsicologicoResponse.informe;
              this.textoConclusiones = this.informePsicologicoResponse.conclusiones;
              this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
              this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
              this.isEdicion = true; // Mantener
              this.toastService.show('Informe actualizado exitosamente', 'success');
            }
          },
          error: (error) => {
            this.toastService.show('Error al actualizar el informe', 'error');
            console.error('Error al actualizar el informe:', error);
          }
        });
      } else {
        // Aquí implementar la lógica de creación
        this.informesPsicologicosService.saveInformePsicologico(this.informePsicologicoResponse)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            this.informePsicologicoResponse = response.body;
            if (this.informePsicologicoResponse && this.informePsicologicoResponse.id) {
              this.textoInforme = this.informePsicologicoResponse.informe;
              this.textoConclusiones = this.informePsicologicoResponse.conclusiones;
              this.caracteresRestantesInforme = this.LIMITE_INFORME - this.textoInforme.length;
              this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - this.textoConclusiones.length;
              this.isEdicion = true; // Activar modo edición
              this.toastService.show('Informe guardado exitosamente', 'success');
            }
          },
          error: (error) => {
            this.toastService.show('Error al guardar el informe', 'error');
            console.error('Error al guardar el informe:', error);
          }
        });
      }
    } else {
      this.toastService.show('Por favor complete todos los campos obligatorios', 'warning');
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.pruebaPsicologicaService.setDataPruebaPsicologica(null); // Limpiar el ID de prueba psicológica al destruir el componente
  }

}
