import { Routes } from "@angular/router";
import { PruebasComponent } from "./pruebas/pruebas.component";
import { EvaluacionesComponent } from "./evaluaciones.component";
import { TurnadoComponent } from "./pruebas/turnado/turnado.component";
import { PorTurnarComponent } from "./pruebas/turnado/por-turnar/por-turnar.component";
import { ReTurnarComponent } from "./pruebas/turnado/re-turnar/re-turnar.component";
import { EvaluacionResultadosComponent } from "./pruebas/evaluacion-resultados/evaluacion-resultados.component";
import { CapturarAlertasRiesgoComponent } from "./pruebas/evaluacion-resultados/capturar-alertas-riesgo/capturar-alertas-riesgo.component";
import { CapturaCedulaComponent } from "./pruebas/evaluacion-resultados/capturaCedula/captura-cedula/captura-cedula.component";
import { TurnadoFaseComponent } from "../turnado-fase/turnado-fase.component";

export const pruebasEvaluacionRoutes: Routes = [
    { path: '', component: EvaluacionesComponent }, 
    { path: 'turnado', 
        component: TurnadoComponent,
        children: [
            { path: 'por-turnar', component: PorTurnarComponent },
            { path: 'reTurnar', component: ReTurnarComponent },
            { path: '', redirectTo: 'por-turnar', pathMatch: 'full' }
        ]
    },
    { 
        path: 'turnado-revision-evaluacion', 
        component: TurnadoFaseComponent,
        data: { origen: 'revision' } 
    },
    { 
        path: 'turnado-supervision-evaluacion', 
        component: TurnadoFaseComponent, 
        data: { origen: 'supervision' } 
    },
    { path: 'resultados', component: EvaluacionResultadosComponent },
    { path: 'resultados/capturar-alertas', component: CapturarAlertasRiesgoComponent}, 
    { path: 'resultados/capturar-cedula', component: CapturaCedulaComponent}, 
    { path: 'prueba/:tipoPrueba', component: PruebasComponent }
]