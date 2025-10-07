import { Routes } from '@angular/router';
import { SolicitudEvaluacionComponent } from './solicitud-evaluacion/solicitud-evaluacion.component';
import { PorAtenderComponent } from './solicitud-evaluacion/por-atender/por-atender.component';
import { ProgramadasComponent } from './solicitud-evaluacion/programadas/programadas.component';
import { AtendidasComponent } from './solicitud-evaluacion/atendidas/atendidas.component';
import { NuevaSolicitudComponent } from './nueva-solicitud/nueva-solicitud.component';
import { ProgramarSolicitudComponent } from './programar-solicitud/programar-solicitud.component';

export const solicitudEvaluacionRoutes: Routes = [
  { path: '',
    component: SolicitudEvaluacionComponent,
    children: [
      { path: 'por-programar', component: PorAtenderComponent },
      { path: 'programadas', component: ProgramadasComponent },
      { path: 'atendidas', component: AtendidasComponent },
      { path: '', redirectTo: 'por-programar', pathMatch: 'full' } // Ruta por defecto
    ]
  },
  { path: 'nueva-solicitud', component: NuevaSolicitudComponent },
  { path: 'edita-solicitud/:idSolicitudEvaluacion', component: NuevaSolicitudComponent },
  { path: 'programar-solicitud/:idSolicitudEvaluacion', component: ProgramarSolicitudComponent },
  { path: 'programar-solicitud/:idSolicitudEvaluacion/:esConsulta', component: ProgramarSolicitudComponent },
  
];

