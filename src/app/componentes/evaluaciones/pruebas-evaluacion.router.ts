import { Routes } from "@angular/router";
import { PruebasComponent } from "./pruebas/pruebas.component";
import { EvaluacionesComponent } from "./evaluaciones.component";
import { TurnadoComponent } from "./pruebas/turnado/turnado.component";
import { PorTurnarComponent } from "./pruebas/turnado/por-turnar/por-turnar.component";
import { ReTurnarComponent } from "./pruebas/turnado/re-turnar/re-turnar.component";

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
    { path: 'prueba/:tipoPrueba', component: PruebasComponent }
]