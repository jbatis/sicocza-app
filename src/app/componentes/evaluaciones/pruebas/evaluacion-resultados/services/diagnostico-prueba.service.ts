import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { CreateDiagnosticoRequest, CriterioItemUI, DiagnosticoResponse, RecomendacionItemUI, UpdateDiagnosticoRequest } from '../models/diagnostico.models';
import { FaseEvaluacionEnum, PruebaEnum } from '../../../../commons/enums/fase-evaluacion.enum';
import { buildCreateDiagnosticoRequestFromUI } from '../capturaCedula/diagnostico-cedula/mapper/diagnostico.mapper';



@Injectable({ providedIn: 'root' })
export class DiagnosticoPruebaService {

    private readonly pathService = 'api/v1/diagnosticos';
    private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;
    
    protected readonly http = inject(HttpClient);

    /** CREATE */
    public create(req: CreateDiagnosticoRequest): Observable<DiagnosticoResponse> {
        return this.http.post<DiagnosticoResponse>(this.apiUrlBase, req).pipe(
        catchError(this.handleError)
        );
    }

    /** READ */
    public getById(id: number): Observable<DiagnosticoResponse> {
        return this.http.get<DiagnosticoResponse>(`${this.apiUrlBase}/${id}`).pipe(
        catchError(this.handleError)
        );
    }

    /** UPDATE (reemplaza detalles) */
    public update(id: number, req: UpdateDiagnosticoRequest): Observable<DiagnosticoResponse> {
        return this.http.put<DiagnosticoResponse>(`${this.apiUrlBase}/${id}`, req).pipe(
        catchError(this.handleError)
        );
    }

    /** Obtener diagnóstico por ID de prueba psicológica */
    public getDiagnosticoByPruebaId(tipoPrueba: FaseEvaluacionEnum | null, idPrueba: number): Observable<DiagnosticoResponse> {
        return this.http.get<DiagnosticoResponse>(`${this.apiUrlBase}/by-prueba/${tipoPrueba}/${idPrueba}`)
        .pipe(catchError(this.handleError));
    }

    /**
     * Helper: toma el estado de tu componente y decide CREATE/UPDATE
     * @param id si viene definido -> update; si no -> create
     */
    public saveFromUI(
        params: {
        id?: number | null;
        idPrueba: number;
        riesgoSeleccionado: number | '';
        listaCriterios: CriterioItemUI[];
        listaRecomendaciones: RecomendacionItemUI[];
        prueba: PruebaEnum | null;
    }
    ): Observable<DiagnosticoResponse> {
        const payload = buildCreateDiagnosticoRequestFromUI(
            params.idPrueba,
            params.riesgoSeleccionado,
            params.listaCriterios,
            params.listaRecomendaciones,
            params.prueba);

        if (params.id && params.id > 0) {
        return this.update(params.id, payload);
        }
        return this.create(payload);
    }

    private handleError(err: any) {
        // Puedes mejorar con un interceptor de errores global
        const msg = err?.error?.message || err?.message || 'Error de comunicación';
        return throwError(() => new Error(msg));
    }
}
