import { Routes } from '@angular/router';
import { WellcomeComponent } from './wellcome/wellcome.component';

export const routes: Routes = [
    { path: '', component: WellcomeComponent }, // Ruta inicial ("/")
    { path: '**', redirectTo: '' } // Redirige cualquier otra URL a la página principal
  ];