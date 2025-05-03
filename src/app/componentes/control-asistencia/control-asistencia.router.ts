import { Routes } from "@angular/router";
import { ValidarCandidatoComponent } from "./validar-candidato/validar-candidato.component";
import { ControlAsistenciaComponent } from "./control-asistencia.component";
import { RecepcionComponent } from "./recepcion/recepcion.component";

export const ControlAsistenciaRoutes: Routes = [
  { path: '', component: ControlAsistenciaComponent },
  { path: 'validar-candidato', component: ValidarCandidatoComponent },
  { path: 'recepcion-asistencia', component: RecepcionComponent }
]
