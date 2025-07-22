import { Component, Input, OnChanges } from '@angular/core';
import { SolicitudEvaluacionServiceService } from '../../../../../solicitudEvaluacion/service/solicitud-evaluacion.service';
import { ISolicitudEvaluacion } from '../../../../../solicitudEvaluacion/solicitud-evaluacion.model';

@Component({
  selector: 'app-datos-candidato-form',
  imports: [],
  templateUrl: './datos-candidato-form.component.html',
  styleUrl: './datos-candidato-form.component.css'
})
export class DatosCandidatoFormComponent implements OnChanges {

  public datosSoliciante: ISolicitudEvaluacion | null = null;
  
  @Input({ required: true, alias: 'idSolicitudEvaluacion' })
  public idSolicitudEvaluacion: number | null = null;

  constructor(private solicitudEvaluacionServiceService: SolicitudEvaluacionServiceService) {
  }
  
  ngOnChanges(): void {
    if (this.idSolicitudEvaluacion) {
      this.solicitudEvaluacionServiceService.getSolicitudCandidatos(this.idSolicitudEvaluacion)
        .subscribe((datos: ISolicitudEvaluacion) => {
          this.datosSoliciante = datos;
        });
    }
  }
}
