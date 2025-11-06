import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { joinUrl } from '../../commons/service/functions-commons';
import {
  CorreccionCedulaCreateDto,
  CorreccionCedulaItemDto,
} from '../models/correccion-cedula-integracion';

@Injectable({ providedIn: 'root' })
export class CorreccionCedulaService {

  private readonly http = inject(HttpClient);

  private pathServiceBase = 'api/v1/correcciones-cedula';

  private baseUrl(): string {
    return joinUrl(
      environment.apiBackendUrl,
      environment.contextBackendUrl,
      this.pathServiceBase
    );
  }

  // Crea una nueva corrección de cédula de integración
  public create(dto: CorreccionCedulaCreateDto): Observable<CorreccionCedulaItemDto> {
    const url = this.baseUrl();
    return this.http.post<CorreccionCedulaItemDto>(url, dto);
  }

  // Lista las correcciones de cédula de integración por idIntegracionCedula
  public list(idIntegracionCedula: number): Observable<CorreccionCedulaItemDto[]> {
    const url = this.baseUrl();
    const params = new HttpParams().set(
      'idIntegracionCedula',
      idIntegracionCedula
    );
    return this.http.get<CorreccionCedulaItemDto[]>(url, { params });
  }
}
