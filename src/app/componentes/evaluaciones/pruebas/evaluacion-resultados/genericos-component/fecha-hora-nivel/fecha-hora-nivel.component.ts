import { Component, inject, Input, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NivelFechaHoraModel } from '../../models/evaluacion-resultados.model';
import { FaseTurnadaService } from '../../../../../turnado-fase/service/fase-turnada.service';
import { FaseEvaluacionEnum } from '../../../../../commons/enums/fase-evaluacion.enum';
import { Subject, takeUntil } from 'rxjs';
import { AmPmPipe } from '../../../../../pipes/ampm.pipe';

@Component({
  selector: 'app-fecha-hora-nivel',
  imports: [FormsModule, ReactiveFormsModule, AmPmPipe],
  templateUrl: './fecha-hora-nivel.component.html',
  styleUrl: './fecha-hora-nivel.component.css'
})
export class FechaHoraNivelComponent implements OnInit, OnDestroy, OnChanges {

  @Input({required: true, alias: 'faseEvaluacion'})
  public faseEvaluacion: FaseEvaluacionEnum | null = null;

  @Input({required: true, alias: 'idSolicitudEvaluacion'})
  public idSolicitudEvaluacion: number | null = null;

  // Subject para manejar la destrucción del componente
  private destroy$ = new Subject<void>();

  // formGroup a llenar con la informacion
  public datosNivelFechaHora !: FormGroup;
  // variable con el modelo de los datos que puede recibir el formulario
  private dataComponent?: NivelFechaHoraModel;

  private faseTurnadaService = inject(FaseTurnadaService);

  constructor(private formBuilder: FormBuilder){}

  // Método para obtener los datos de la evaluación y llenar el formulario
  public obtenerDatosEvaluacionAsistencia(): void {
    const faseEvaluacion = this.faseEvaluacion?.toString() ?? '';
    const idSolicitudEvaluacion = this.idSolicitudEvaluacion ?? 0;
    this.faseTurnadaService.getFaseEvaluacionAsistenciaPorFaseYSolicitud(
      faseEvaluacion, 
      idSolicitudEvaluacion
    )
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (datosAsistencia) => {
        this.dataComponent = {
          idSolicitudEvaluacion: this.idSolicitudEvaluacion,
          faseEvaluacion: datosAsistencia.faseEvaluacion,
          dsFechaEvaluacion: datosAsistencia.fechaEvaluacion,
          dsHoraEvaluacion: datosAsistencia.horarioEvaluacion,
          registroAsistencia: datosAsistencia.dsRegistroAsistencia
        };
        this.datosNivelFechaHora.patchValue(this.dataComponent);
      },
      error: (error) => {
        console.error('Error al obtener datos de asistencia:', error);
      }
    });
  }

  // construir el formulario con valores iniciales
  private constructorFormNivelFechaHora(){
    return this.datosNivelFechaHora = this.formBuilder.group({
      idSolicitudEvaluacion:[null],
      faseEvaluacion:[null],
      dsFechaEvaluacion:[''],
      dsHoraEvaluacion:[''],
      registroAsistencia:['']
    });
  }


  ngOnInit(): void {
    this.constructorFormNivelFechaHora();
  }

  ngOnChanges(): void {
    if (this.faseEvaluacion && this.idSolicitudEvaluacion) {
      this.obtenerDatosEvaluacionAsistencia();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
