import { CommonModule, Location } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { ConfirmacionComponent } from '../../commons/confirmacion/confirmacion.component';
import { ActivatedRoute } from '@angular/router';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { FlujoSolicitudEvaluacion, IProgramaFaseEvaluacion } from '../solicitud-evaluacion.model';
import { forkJoin, timer } from 'rxjs';
import { ComboModel } from '../../commons/models/combo.model';
import { ServicesCommonsService } from '../../commons/service/services-commons.service';

@Component({
  selector: 'app-programar-solicitud',
  imports: [CommonModule, FormsModule, NotificacionComponent, ConfirmacionComponent],
  templateUrl: './programar-solicitud.component.html',
  styleUrl: './programar-solicitud.component.css'
})
export class ProgramarSolicitudComponent implements OnInit {

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  @ViewChild('confirmDialog1') 
  public confirmDialog1!: ConfirmacionComponent;
  
  private toastService = inject(NotificacionService);

  public sedes: ComboModel[] = [];

  public showFases = false;

  public isConsultaView: boolean = false;

  public sections = [
    { id: 'one', title: '1099293-XEXX010101HNEXXXA4-2020', content: 
      [
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Psicotécnica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Psicológica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Socioeconómica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Toxicológica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Médica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        }
      ]
     }
  ];

  activeSection: string | null = null; // Ninguna sección abierta al inicio

  public toggleSection(sectionId: string) {
    this.activeSection = this.activeSection === sectionId ? null : sectionId;
  }

  public flujoControlConfianza?: FlujoSolicitudEvaluacion;
  public fechaApp: string = '';
  public idProccess: string = '';

  constructor(
    private location: Location, 
    private route: ActivatedRoute, 
    private solicitudEvaluacionService: SolicitudEvaluacionServiceService,
    private servicesCommonsService: ServicesCommonsService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idProccess = params.get('idProceso');
      this.isConsultaView = params.get('esConsulta') === 'true' ? true : false;
      forkJoin({
        solicitudEvaluacion: this.solicitudEvaluacionService.getSolicitudEvaluacion(idProccess),
        sedes: this.solicitudEvaluacionService.getSedes(),
        fechaApp: this.servicesCommonsService.getFechaApp()
      }).subscribe({
        next: (data) => {
          this.flujoControlConfianza = data.solicitudEvaluacion;
          this.sedes = data.sedes;
          this.fechaApp = data.fechaApp.fecha;
          this.idProccess = idProccess ?? '';
          // Esto se realiza con la finalidad de igualar el objeto de la sede de evaluación para el select.
          this.flujoControlConfianza.sp.fasesEvaluacion?.forEach(fase => {
            const sedeEncontrada = this.sedes.find(s => s.value === fase.sedeEvaluacion?.value);
            if (sedeEncontrada) {
              fase.sedeEvaluacion = sedeEncontrada;
            }
          });
        }, error: (err) => {
          console.error('Error al cargar la pantalla.', err);
          this.toastService.show('Error al cargar la pantalla.', 'error');
          this.regresar();
        }
      });
    });  
  }

  async doGuardaPrograma(isProgramar: boolean = false) {

    if (!this.doValidaFasesEvaluacion()) {
      this.toastService.show('No se puede guardar la programación, existen fechas duplicadas para el mismo horario.', 'error');
      return;
    }

    if (isProgramar === true) {
      const confirmed = await this.confirmDialog.confirm('¿Estás seguro de guardar la programación?');
      if (confirmed) {
        let fasesNoConfiguradas = this.obtenerFasesNoConfiguradas();
        if (fasesNoConfiguradas > 0) {
          let continuar = await this.confirmDialog1.confirm(`Existe ${fasesNoConfiguradas} fase(s) de evaluación que no estan configuradas, ¿desea continuar?`);
          if (!continuar) { 
            return;
          } else {
            this.doPorProgramarFaseEvaluacion();
          }
        } else {
          this.doPorProgramarFaseEvaluacion();
        }
      }
    } else {
      this.doSaveSolictudEvaluacion();
    }
  }

  private doSaveSolictudEvaluacion() {
    if (this.flujoControlConfianza) {
      this.solicitudEvaluacionService.doSaveSolictudEvaluacion(this.flujoControlConfianza).subscribe({
        next: (response) => {
          this.toastService.show('Se realizó el guardado correctamente!', 'success');
          console.info('Guardado correctamente!', response);
        },
        error: (err) => {
          this.toastService.show('Error al realizar el guardado.', 'error');
          console.error('Error al guardar la programación.', err);
        }
      });
    }
  }

  private doPorProgramarFaseEvaluacion() {
    if (this.flujoControlConfianza) {
      this.solicitudEvaluacionService.doMoveToPhasePorProgramar(this.flujoControlConfianza).subscribe({
        next: (response) => {
          this.toastService.show('Se realizó la programación correctamente!', 'success');
          console.info('Programación guardada correctamente!', response);
          timer(1000).subscribe(() => {
            this.location.back();
          });
        },
        error: (err) => {
          this.toastService.show('Error al realizar la programación.', 'error');
          console.error('Error al guardar la programación.', err);
        }
      });
    }
  }

  /**
   * Permite regresar a la pantalla anterior.
   */
  public regresar() {
    this.location.back();
  }

  /**
   * Permite validar el registro de la fase de evaluación.
   * @param fasesEvaluacion 
   */
  public doValidaRegistro(fasesEvaluacion: IProgramaFaseEvaluacion) {
    fasesEvaluacion.configurado = fasesEvaluacion.sedeEvaluacion !== null && 
                                  (fasesEvaluacion.fechaEvaluacion !== null && !fasesEvaluacion.fechaEvaluacion == false)  && 
                                  (fasesEvaluacion.horarioEvaluacion !== null && !fasesEvaluacion.horarioEvaluacion == false);
  }

  /**
   * Permite evitar que se escriba en el campo de fecha.
   * @param event 
   */
  public disableTyping(event: KeyboardEvent) {
    event.preventDefault();
  }

  /**
   * Permite validar las fases de evaluación, para que no se repitan las fechas y horarios.
   * @returns boolean; si hay duplicados, retorna false; si no hay duplicados, retorna true.
   */
  private doValidaFasesEvaluacion() {
    const fases = this.flujoControlConfianza?.sp.fasesEvaluacion ?? [];
    // devuelve true si al menos un elemento cumple la condición; si ambos campos tienen valor, valida duplicados
    const existeDuplicado = fases.some((fase, index, arr) => 
      // Si algun campo: fechaEvaluacion y horarioEvaluacion es vacío, esa fase se ignora (no se valida duplicado).
      fase.fechaEvaluacion && fase.horarioEvaluacion && 
      arr.findIndex(f => 
        f.fechaEvaluacion === fase.fechaEvaluacion &&
        f.horarioEvaluacion === fase.horarioEvaluacion
      ) !== index
    );
    return !existeDuplicado;
  }
  

  private obtenerFasesNoConfiguradas() {
    const fases = this.flujoControlConfianza?.sp.fasesEvaluacion ?? [];
    return fases.filter(fase => fase.configurado === false).length;
  }

}
