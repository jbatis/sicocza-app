import { Routes } from '@angular/router';
import { WellcomeComponent } from './wellcome/wellcome.component';
import { solicitudEvaluacionRoutes } from './componentes/solicitudEvaluacion/solicitud-evaluacion.routes';
import { ReprogramarSolicitudesComponent } from './componentes/solicitudEvaluacion/reprogramar-solicitudes/reprogramar-solicitudes.component';
import { ReprogramarComponent } from './componentes/solicitudEvaluacion/reprogramar-solicitudes/reprogramar/reprogramar.component';
import { pruebasEvaluacionRoutes } from './componentes/evaluaciones/pruebas-evaluacion.router';
import { ControlAsistenciaRoutes } from './componentes/control-asistencia/control-asistencia.router';
import { investigacioAntecedentesRoutes } from './componentes/investigacion/investigacion-antecedentes.router';

export const routes: Routes = [
    { path: '', component: WellcomeComponent }, // Ruta inicial ("/")
    { path: 'solicitud-evaluacion', children: solicitudEvaluacionRoutes },
    { path: 'reprogramar', component: ReprogramarSolicitudesComponent },
    { path: 'reprogramar/solicitud', component: ReprogramarComponent },
    { path: 'evaluacion', children: pruebasEvaluacionRoutes },
    { path: 'investigacion-antecedentes', children: investigacioAntecedentesRoutes },
    { path: 'control-asistencia', children: ControlAsistenciaRoutes },
    { path: '**', redirectTo: '' } // Redirige cualquier otra URL a la página principal
  ];
