import { Routes } from '@angular/router';
import { WellcomeComponent } from './wellcome/wellcome.component';
import { solicitudEvaluacionRoutes } from './componentes/solicitudEvaluacion/solicitud-evaluacion.routes';
import { ReprogramarSolicitudesComponent } from './componentes/solicitudEvaluacion/reprogramar-solicitudes/reprogramar-solicitudes.component';
import { ReprogramarComponent } from './componentes/solicitudEvaluacion/reprogramar-solicitudes/reprogramar/reprogramar.component';
import { turnadoRoutes } from './componentes/turnado/turnado.routers';

export const routes: Routes = [
    { path: '', component: WellcomeComponent }, // Ruta inicial ("/")
    { path: 'solicitud-evaluacion', children: solicitudEvaluacionRoutes },
    { path: 'turnado', children: turnadoRoutes },
    { path: 'reprogramar', component: ReprogramarSolicitudesComponent },
    { path: 'reprogramar/solicitud', component: ReprogramarComponent }, 
    { path: '**', redirectTo: '' } // Redirige cualquier otra URL a la página principal
  ];