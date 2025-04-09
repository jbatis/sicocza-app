import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServicesCommonsService {

  private apiBackendUrl = 'http://localhost:8081/api/commons-utils';

  protected readonly http = inject(HttpClient);

  constructor() { }

  /**
   * Permite obtener la fecha del servidor
   * @returns Observable<{ fecha: string }>
   */
  public getFechaApp(): Observable<{ fecha: string }> {
    return this.http.get<{ fecha: string }>(`${this.apiBackendUrl}/fecha-app`);
  }

}
