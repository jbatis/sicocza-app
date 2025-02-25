import { Routes } from '@angular/router';
import { WellcomeComponent } from './wellcome/wellcome.component';
import { solicitudEvaluacionRoutes } from './componentes/solicitudEvaluacion/solicitud-evaluacion.routes';
import { ReprogramarSolicitudesComponent } from './componentes/solicitudEvaluacion/reprogramar-solicitudes/reprogramar-solicitudes.component';
import { ReprogramarComponent } from './componentes/solicitudEvaluacion/reprogramar-solicitudes/reprogramar/reprogramar.component';
import { turnadoRoutes } from './componentes/turnado/turnado.routers';
import { PsicotecnicaComponent } from './componentes/turnado/evaluaciones/psicotecnica/psicotecnica.component';

export const routes: Routes = [
    { path: '', component: WellcomeComponent }, // Ruta inicial ("/")
    { path: 'solicitud-evaluacion', children: solicitudEvaluacionRoutes },
    { path: 'evaluaciones', children: turnadoRoutes },
    { path: 'reprogramar', component: ReprogramarSolicitudesComponent },
    { path: 'reprogramar/solicitud', component: ReprogramarComponent },
      // { path: 'psicotecnica', component: PsicotecnicaComponent },
    { path: '**', redirectTo: '' } // Redirige cualquier otra URL a la página principal
  ];
