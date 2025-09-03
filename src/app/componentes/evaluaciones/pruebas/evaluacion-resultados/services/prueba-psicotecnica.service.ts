import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  PruebaPsicotecnicaDTO
} from '../models/psicotecnica.models';
import { environment } from '../../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PruebaPsicotecnicaService {

  private readonly pathService = 'api/v1/prueba-psicotecnica';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);    

    /**
   * GET /by-captura/{capturaCedulaId}
   * Si el backend responde 404 -> devolvemos null (no encontrada).
   */
  public getPruebaPsicotecnicaByCapturaCedula(idCapturaCedula: number): Observable<PruebaPsicotecnicaDTO | null> {
    const params = new HttpParams().set('idCapturaCedula', idCapturaCedula.toString());
    return this.http.get<PruebaPsicotecnicaDTO | null>(`${this.apiUrlBase}/by-captura/${idCapturaCedula}`, { params });
  }

  // INSERT (primer guardado: textos + imágenes en una sola petición)
  public save(
    idCapturaCedula: number | null, 
    payload: PruebaPsicotecnicaDTO, 
    archivos?: { 
      factores?: File; 
      escenarios?: File
    }): Observable<PruebaPsicotecnicaDTO> {
    const form = new FormData();
    form.append('payload', new Blob([JSON.stringify(payload)], { type: 'application/json' }));
    form.append('idCapturaCedula', idCapturaCedula ? idCapturaCedula.toString() : '');
    if (archivos?.factores) form.append('factores', archivos.factores);
    if (archivos?.escenarios) form.append('escenarios', archivos.escenarios);
    return this.http.post<PruebaPsicotecnicaDTO>(`${this.apiUrlBase}`, form);
  }

  // UPDATE textos (sin imágenes)
  public updateTextos(idPrueba: number | null, payload: PruebaPsicotecnicaDTO): Observable<PruebaPsicotecnicaDTO> {
    return this.http.put<PruebaPsicotecnicaDTO>(`${this.apiUrlBase}/${idPrueba}/textos`, payload);
  }

  public deleteResultadoPregunta(idPrueba: number | null): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrlBase}/${idPrueba}/resultados-preguntas`);
  }

  public deleteResultadoPsicotecnico(idPrueba: number | null): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrlBase}/${idPrueba}/resultados-psicotecnicos`);
  }

  // UPDATE imagen individual (Factores de Interpretación)
  public updateImagenFactores(idPrueba: number | null, file: File): Observable<{ idDocumento: number }> {
    const form = new FormData();
    form.append('file', file);
    return this.http.put<{ idDocumento: number }>(`${this.apiUrlBase}/${idPrueba}/imagen/factores`, form);
  }

  // UPDATE imagen individual (Escenarios de Integridad)
  public updateImagenEscenarios(idPrueba: number | null, file: File): Observable<{ idDocumento: number }> {
    const form = new FormData();
    form.append('file', file);
    return this.http.put<{ idDocumento: number }>(`${this.apiUrlBase}/${idPrueba}/imagen/escenarios`, form);
  }

}
