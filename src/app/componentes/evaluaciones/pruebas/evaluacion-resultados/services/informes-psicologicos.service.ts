import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../../environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import { InformePsicologicoResponse } from "../models/informe-psicologico-response.model";

export type InformePsicologicoResponseType = HttpResponse<InformePsicologicoResponse>;

@Injectable({
  providedIn: 'root'
})
export class InformesPsicologicosService {

    private readonly pathService = 'api/v1/informes-psicologicos';
    private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

    protected readonly http = inject(HttpClient);

    constructor() { }

    /**
     * Obtiene el informe psicológico por ID de prueba psicológica
     * @param idPruebaPsicologica - ID de la prueba psicológica
     * @returns Observable con el informe psicológico
     */
    public getInformePsicologico(idPruebaPsicologica: number): Observable<InformePsicologicoResponse> {
        const url = `${this.apiUrlBase}/by-prueba/${idPruebaPsicologica}`;
        return this.http.get<InformePsicologicoResponse>(url);
    }

    /**
     * Guarda o actualiza el informe psicológico
     * @param informe - Objeto con los datos del informe psicológico
     * @returns Observable con la respuesta del servidor
     */
    public saveInformePsicologico(informe: InformePsicologicoResponse): Observable<InformePsicologicoResponseType> {
        const url = `${this.apiUrlBase}`;
        return this.http.post<InformePsicologicoResponse>(url, informe, { observe: 'response' });
    }

    /**
     * Actualiza un informe psicológico existente
     * @param informe - Objeto con los datos del informe psicológico
     * @returns Observable con la respuesta del servidor
     */
    public updateInformePsicologico(informe: InformePsicologicoResponse): Observable<InformePsicologicoResponseType> {
        const url = `${this.apiUrlBase}/${informe.id}`;
        return this.http.put<InformePsicologicoResponse>(url, informe, { observe: 'response' });
    }

}