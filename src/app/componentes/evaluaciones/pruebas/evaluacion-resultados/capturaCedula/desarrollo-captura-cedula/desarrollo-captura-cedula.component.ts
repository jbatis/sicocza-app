import { Component } from '@angular/core';
import { ConsultaAlertaRiesgoComponent } from '../../consulta-alerta-riesgo/consulta-alerta-riesgo.component';
import { InformePruebaComponent } from '../informe-prueba/informe-prueba.component';
import { DiagnosticoCedulaComponent } from '../diagnostico-cedula/diagnostico-cedula.component';

@Component({
  selector: 'app-desarrollo-captura-cedula',
  imports: [
    ConsultaAlertaRiesgoComponent,
    InformePruebaComponent,
    DiagnosticoCedulaComponent
  ],
  templateUrl: './desarrollo-captura-cedula.component.html',
  styleUrl: './desarrollo-captura-cedula.component.css'
})
export class DesarrolloCapturaCedulaComponent {

}
