import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { TabsGenericoModel } from '../models/combo.model';
import { TabsHorizontalesComponent } from '../generic-components/tabs-horizontales/tabs-horizontales.component';

@Injectable({
  providedIn: 'root'
})
export class ServicesCommonsService {
  /**
   * Servicio para obtener información común de la aplicación
   */
  private pathService = 'api/v1/commons-utils';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  /**
   * Permite obtener la fecha del servidor
   * @returns Observable<{ fecha: string }>
   */
  public getFechaApp(): Observable<{ fecha: string }> {
    return this.http.get<{ fecha: string }>(`${this.apiUrlBase}/fecha-app`);
  }

}
