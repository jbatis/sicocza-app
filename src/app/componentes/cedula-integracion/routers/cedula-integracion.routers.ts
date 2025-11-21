import { ActivatedRouteSnapshot, CanActivateFn, Router, Routes } from "@angular/router";
import { CedulaIntegracionComponent } from "../cedula-integracion.component";
import { TunadorCedulaIntegracionMainComponent } from "../turnador/turnador.main";
import { TunadorIntegradorCedulaComponent } from "../turnador/tunador-integrador-cedula/tunador-integrador-cedula.component";
import { PorTurnarCedulaIntegracionComponent } from "../turnador/por-turnar-cedula-integracion/por-turnar-cedula-integracion.component";
import { PorReTurnarCedulaIntegracionComponent } from "../turnador/por-re-turnar-cedula-integracion/por-re-turnar-cedula-integracion.component";
import { inject } from "@angular/core";
import { Origen, ORIGENES } from "../service/cedula-integracion.service";
import { ElaboracionCedulaIntegracionComponent } from "../elaboracion-cedula-integracion/elaboracion-cedula-integracion.component";

export const CedulaIntegracionRoutes: Routes = [
    { path: '', component: CedulaIntegracionComponent },
    { path: 'resultados/capturar-cedula-integracion', component: ElaboracionCedulaIntegracionComponent}, 
];


// Reutilizamos los hijos (por-turnar / reTurnar)
const CHILDREN_SHARED: Routes = [
  { path: 'por-turnar', component: PorTurnarCedulaIntegracionComponent },
  { path: 'reTurnar',   component: PorReTurnarCedulaIntegracionComponent },
];

export const origenGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const router = inject(Router);
  const origen = route.paramMap.get('origen');
  if (origen && ORIGENES.includes(origen as Origen)) return true;
  router.navigate(['/turnado-integracion']);
  return false;
};

export const TurnadorIntegracionRoutes: Routes = [
  { path: '', component: TunadorCedulaIntegracionMainComponent },
// Rama TURNADO: default -> por-turnar
  {
    path: 'turnado',
    children: [
      {
        path: ':origen',
        component: TunadorIntegradorCedulaComponent,
        canActivate: [origenGuard],
        runGuardsAndResolvers: 'paramsOrQueryParamsChange',
        children: [
          // redirect por rama
          { path: '', pathMatch: 'full', redirectTo: 'por-turnar' },
          ...CHILDREN_SHARED,
        ],
      },
    ],
  },
  // Rama RETURNADO: default -> reTurnar
  {
    path: 'reTurnado',
    children: [
      {
        path: ':origen',
        component: TunadorIntegradorCedulaComponent,
        canActivate: [origenGuard],
        runGuardsAndResolvers: 'paramsOrQueryParamsChange',
        children: [
          // redirect por rama
          { path: '', pathMatch: 'full', redirectTo: 'reTurnar' },
          ...CHILDREN_SHARED,
        ],
      },
    ],
  }
];
