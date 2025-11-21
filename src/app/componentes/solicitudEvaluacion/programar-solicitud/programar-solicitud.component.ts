import { CommonModule, Location } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { ConfirmacionComponent } from '../../commons/confirmacion/confirmacion.component';
import { ActivatedRoute } from '@angular/router';
import { SolicitudEvaluacionServiceService } from '../service/solicitud-evaluacion.service';
import { DetalleEvaluacionProgramada, IProgramaFaseEvaluacion } from '../solicitud-evaluacion.model';
import { forkJoin, timer } from 'rxjs';
import { ComboModel } from '../../commons/models/combo.model';
import { ServicesCommonsService } from '../../commons/service/services-commons.service';
import { CatalogoEvaluacionService } from '../service/catalogos-evaluacion.service';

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

  public funciones?: string;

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

  public solicitudEvaluacion?: DetalleEvaluacionProgramada;
  public fechaApp: string = '';

  constructor(
    private location: Location, 
    private route: ActivatedRoute, 
    private solicitudEvaluacionService: SolicitudEvaluacionServiceService,
    private catalogoEvaluacionService: CatalogoEvaluacionService,
    private servicesCommonsService: ServicesCommonsService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idSolicitud = params.get('idSolicitudEvaluacion');
      this.isConsultaView = params.get('esConsulta') === 'true' ? true : false;
      forkJoin({
        solicitudEvaluacion: this.solicitudEvaluacionService.getDetalleEvaluacionProgramada(idSolicitud),
        fechaApp: this.servicesCommonsService.getFechaApp(),
        sedesEvaluacion: this.catalogoEvaluacionService.getSedes(),
        funcionesEvaluacion: this.solicitudEvaluacionService.getFuncionesEvaluacion(idSolicitud)
      }).subscribe({
        next: (data) => {
          this.solicitudEvaluacion = data.solicitudEvaluacion;
          this.fechaApp = data.fechaApp.fecha;
          this.sedes = data.sedesEvaluacion;
          this.funciones = data.funcionesEvaluacion.body?.mensaje;
          // Esto se realiza con la finalidad de igualar el objeto de la sede de evaluación para el select.
          this.solicitudEvaluacion.fasesEvaluacion?.forEach(fase => {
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
    if (this.doValidaFasesEvaluacion()) {
      this.toastService.show('No se puede guardar la programación, existen fechas duplicadas para el mismo horario y sede.', 'error');
      return;
    }
    if (isProgramar === true) {
      const confirmed = await this.confirmDialog.confirm('¿Estás seguro de guardar la programación?');
      if (confirmed) {
        let fasesNoConfiguradas = this.obtenerFasesNoConfiguradas();
        if (fasesNoConfiguradas === 5) {
          this.toastService.show('No se puede programar la evaluación, no hay fases de evaluación configuradas.', 'error');
          return;
        }
        let continuar = await this.confirmDialog1.confirm(`Existe ${fasesNoConfiguradas} fase(s) de evaluación que no estan configuradas, ¿desea continuar?`);
        if (!continuar) { 
          return;
        } else {
          this.doProgramaFasesEvaluacion();
        }
      }
    } else {
      this.doSaveSolictudEvaluacion();
    } 
  }

  /**
   * Solo realiza el guardado de como este el registro.
   */
  private doSaveSolictudEvaluacion() {
    if (this.solicitudEvaluacion) {
      this.solicitudEvaluacionService.doSaveConfiguracionFasesEvaluacion(this.solicitudEvaluacion).
      subscribe({
        next: (response) => {
          this.toastService.show('Se realizó el guardado correctamente!', 'success');
          this.solicitudEvaluacion = response.body ?? undefined;
          // Normalizar referencias de sedeEvaluacion
          // Esto se realiza con la finalidad de igualar el objeto de la sede de evaluación para el select.
          this.solicitudEvaluacion?.fasesEvaluacion.forEach(fase => {
              if (fase.sedeEvaluacion) {
                const encontrada = this.sedes.find(s => s.value === fase.sedeEvaluacion?.value);
                fase.sedeEvaluacion = encontrada ?? null;
              }
            });
        }, error: (err) => {
          this.toastService.show('Error al realizar el guardado.', 'error');
          console.error('Error al guardar la programación.', err);
        }
      });
    }
  }

  /**
   * Permite realizar la programación de las fases de evaluación.
   */
  private doProgramaFasesEvaluacion() {
    if (this.solicitudEvaluacion) {
      this.solicitudEvaluacionService.doProgramaConfiguracionFasesEvaluacion(this.solicitudEvaluacion).
      subscribe({
        next: (response) => {
          this.toastService.show('Se realizó la programación correctamente!', 'success');
          timer(1000).subscribe(() => {
            this.location.back();
          });
        }, error: (err) => {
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
  private doValidaFasesEvaluacion(): boolean {
    const fases = this.solicitudEvaluacion?.fasesEvaluacion ?? [];
    // Normaliza la hora a formato HH:MM
    const normalizarHora = (hora?: string | null) => {
      if (!hora) { return ''; }
      const partes = hora.split(':');
      return partes.length >= 2 ? `${partes[0]}:${partes[1]}` : hora;
    };
    // Normaliza la fecha a formato YYYY-MM-DD
    const normalizarFecha = (fecha: unknown) => {
      if (!fecha) { return ''; }
      // dayjs expone format; si ya viene texto, se toma la parte de fecha.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (fecha as any).format ? (fecha as any).format('YYYY-MM-DD') : String(fecha).split('T')[0];
    };

    // true si existe otro registro con los tres campos iguales
    return fases.some((fase, index, arr) =>
      fase.sedeEvaluacion && fase.fechaEvaluacion && fase.horarioEvaluacion &&
      arr.findIndex((f, i) => {
        if (f.sedeEvaluacion && f.fechaEvaluacion && f.horarioEvaluacion) {
          var resultado = 
          i !== index && // evitar compararse consigo mismo
          f.sedeEvaluacion?.value === fase.sedeEvaluacion?.value &&
          normalizarFecha(f.fechaEvaluacion) === normalizarFecha(fase.fechaEvaluacion) &&
          normalizarHora(f.horarioEvaluacion) === normalizarHora(fase.horarioEvaluacion);
          return resultado;
        }
        else {
          return false;
        }
      }) !== -1
    );
  }
  
  /**
   * Permite obtener el numero de fases no configuradas.
   * @returns numero de fases no configuradas.
   */
  private obtenerFasesNoConfiguradas(): number {
    const fases = this.solicitudEvaluacion?.fasesEvaluacion ?? [];
    return fases.filter(fase => fase.configurado === false).length;
  }

}
