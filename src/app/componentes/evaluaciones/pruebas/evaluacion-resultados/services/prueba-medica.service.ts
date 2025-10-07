// src/app/core/services/prueba-medica.service.ts
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { PruebaMedicaDTO } from './signos-vitales.service';


@Injectable({ providedIn: 'root' })
export class PruebaMedicaService {

    private readonly pathService = 'api/v1/pruebas-medicas';
    private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;
    protected readonly http = inject(HttpClient);

    /**
     * GET /by-captura/{capturaCedulaId}
     * Si el backend responde 404 -> devolvemos null (no encontrada).
     */
    public getPruebaMedicaByCapturaCedula(capturaCedulaId: number | null | undefined): Observable<PruebaMedicaDTO | null> {
        if (!capturaCedulaId) 
            return throwError(() => new Error('Error en el API, el ID de captura cedula no puede ser nulo o indefinido'));
        const url = `${this.apiUrlBase}/by-captura/${capturaCedulaId}`;
        return this.http.get<PruebaMedicaDTO>(url).pipe(
            catchError((err: HttpErrorResponse) => {
                if (err.status === 404) return of(null);
                return throwError(() => err);
            })
        );
    }

    /**
     * POST /captura/{capturaCedulaId}
     * Crea una nueva Prueba Médica para la captura dada.
     */
    public create(capturaCedulaId: number | null, request: PruebaMedicaDTO): Observable<PruebaMedicaDTO> {
        if (!capturaCedulaId) 
            return throwError(() => new Error('ID de captura cedula es requerido'));
        const url = `${this.apiUrlBase}/captura/${capturaCedulaId}`;
        return this.http.post<PruebaMedicaDTO>(url, request);
    }

    /**
     * PUT /{id}
     * Actualiza una Prueba Médica existente.
     */
    public update(request: PruebaMedicaDTO): Observable<PruebaMedicaDTO> {
        if (!request.id) 
            return throwError(() => new Error('ID de Prueba Médica es requerido'));
        let id: number = request.id;
        const url = `${this.apiUrlBase}/${id}`;
        return this.http.put<PruebaMedicaDTO>(url, request);
    }
}
