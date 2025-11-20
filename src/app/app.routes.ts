import { Routes } from '@angular/router';
import { WellcomeComponent } from './wellcome/wellcome.component';
import { solicitudEvaluacionRoutes } from './componentes/solicitudEvaluacion/solicitud-evaluacion.routes';
import { ReprogramarComponent } from './componentes/solicitudEvaluacion/reprogramar-solicitudes/reprogramar/reprogramar.component';
import { pruebasEvaluacionRoutes } from './componentes/evaluaciones/pruebas-evaluacion.router';
import { ControlAsistenciaRoutes } from './componentes/control-asistencia/control-asistencia.router';
import { investigacioAntecedentesRoutes } from './componentes/investigacion/investigacion-antecedentes.router';
import { LoginComponent } from './login/login.component';
import { authGuard } from './login/componentes/auth-guard';
import { CedulaIntegracionRoutes, TurnadorIntegracionRoutes } from './componentes/cedula-integracion/routers/cedula-integracion.routers';
import { NotificacionIntegracionRoutes } from './componentes/notificaciones/routers/gestion-notificaciones.router';

export const routes: Routes = [
    { path: '', component: WellcomeComponent, canActivate: [authGuard] },
    { path: 'login', component: LoginComponent},
    { path: 'solicitud-evaluacion', children: solicitudEvaluacionRoutes, canActivate: [authGuard] },
    //{ path: 'reprogramar', component: ReprogramarSolicitudesComponent, canActivate: [authGuard] },
    { path: 'reprogramar/solicitud', component: ReprogramarComponent, canActivate: [authGuard] },
    { path: 'evaluacion', children: pruebasEvaluacionRoutes, canActivate: [authGuard] },
    { path: 'investigacion-antecedentes', children: investigacioAntecedentesRoutes, canActivate: [authGuard] },
    { path: 'control-asistencia', children: ControlAsistenciaRoutes, canActivate: [authGuard] },
    { path: 'reporte-integral', children: CedulaIntegracionRoutes, canActivate: [authGuard] },
    { path: 'turnado-integracion', children: TurnadorIntegracionRoutes, canActivate: [authGuard] },
    { path: 'notificacion-integracion', children: NotificacionIntegracionRoutes, canActivate: [authGuard] },
    { path: '**', redirectTo: '' } // Redirige cualquier otra URL a la página principal
  ];
