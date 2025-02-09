import { Routes } from '@angular/router';
import { WellcomeComponent } from './wellcome/wellcome.component';
import { solicitudEvaluacionRoutes } from './componentes/solicitudEvaluacion/solicitud-evaluacion.routes';

export const routes: Routes = [
    { path: '', component: WellcomeComponent }, // Ruta inicial ("/")
    { path: 'solicitud-evaluacion', children: solicitudEvaluacionRoutes }, // Agregar la nueva ruta
    { path: '**', redirectTo: '' } // Redirige cualquier otra URL a la página principal
  ];