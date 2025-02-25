import { Routes } from "@angular/router";
import { EvaluacionesComponent } from "./evaluaciones/evaluaciones.component";
import { ConfigurarEvaluacionTurnadoComponent } from "./evaluaciones/configurar-evaluacion-turnado/configurar-evaluacion-turnado.component";
import { TurnadoMainComponent } from "./turnado-main.component";
import { PsicotecnicaComponent } from "./evaluaciones/psicotecnica/psicotecnica.component";
import { TurnadoEvaluacionComponent } from "./evaluaciones/psicotecnica/turnado-evaluacion/turnado-evaluacion.component";


export const turnadoRoutes: Routes = [
  { path: '',
    component: TurnadoMainComponent,
    children: [
      { path: 'evaluaciones', component: EvaluacionesComponent },
      { path: 'evaluaciones/configurar', component: ConfigurarEvaluacionTurnadoComponent },
      { path: 'psicotecnica', component: PsicotecnicaComponent },
      { path: 'turnado-detalle', component: TurnadoEvaluacionComponent },
      { path: '', redirectTo: 'evaluaciones', pathMatch: 'full' } // Ruta por defecto
    ]
  }
];
