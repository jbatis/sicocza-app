import { Routes } from "@angular/router";
import { InvestigacionComponent } from "./investigacion.component";
import { TurnadoInvestigadorComponent } from "./turnado-investigador/turnado-investigador.component";
import { ReTurnarInvestigadorComponent } from "./turnado-investigador/re-turnar-investigador/re-turnar-investigador.component";
import { PorTurnarInvestigadorComponent } from "./turnado-investigador/por-turnar-investigador/por-turnar-investigador.component";
import { CapturaInvestigacionComponent } from "./captura-investigacion/captura-investigacion.component";
import { DetalleCapturaInvestigacionComponent } from "./captura-investigacion/detalle-captura-investigacion/detalle-captura-investigacion.component";

export const investigacioAntecedentesRoutes: Routes = [
    { path: '', component: InvestigacionComponent }, 
    { path: 'turnado', 
        component: TurnadoInvestigadorComponent,
        children: [
            { path: 'por-turnar', component: PorTurnarInvestigadorComponent },
            { path: 'reTurnar', component: ReTurnarInvestigadorComponent },
            { path: '', redirectTo: 'por-turnar', pathMatch: 'full' }
        ]
    },
    { path: 'antecedentes-detail', component: CapturaInvestigacionComponent },
    { path: 'antecedente-detail/:idSolicitudEvaluacion', component: DetalleCapturaInvestigacionComponent }
]