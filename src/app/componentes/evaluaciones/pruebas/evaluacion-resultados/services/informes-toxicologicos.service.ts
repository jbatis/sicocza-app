import { HttpClient, HttpResponse } from "@angular/common/http";
import { InformePruebaResponse } from "../models/informe-prueba-response.model";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../../environments/environment";
import { Observable } from "rxjs";

export type InformePruebaResponseType = HttpResponse<InformePruebaResponse>;

@Injectable({
  providedIn: 'root'
})
export class InformesToxicologicosService {

    private readonly pathService = 'api/v1/informes-toxicologicos';
    private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

    protected readonly http = inject(HttpClient);

    constructor() { }

    /**
     * Obtiene el informe psicotécnico por ID de prueba psicotécnica
     * @param idPrueba - ID de la prueba psicotécnica
     * @returns Observable con el informe psicotécnico
     */
    public getInforme(idPrueba: number): Observable<InformePruebaResponse> {
        const url = `${this.apiUrlBase}/by-prueba/${idPrueba}`;
        return this.http.get<InformePruebaResponse>(url);
    }

    /**
     * Guarda o actualiza el informe psicotécnico
     * @param informe - Objeto con los datos del informe psicotécnico
     * @returns Observable con la respuesta del servidor
     */
    public saveInforme(informe: InformePruebaResponse): Observable<InformePruebaResponseType> {
        const url = `${this.apiUrlBase}`;
        return this.http.post<InformePruebaResponse>(url, informe, { observe: 'response' });
    }

    /**
     * Actualiza un informe psicotécnico existente
     * @param informe - Objeto con los datos del informe psicotécnico
     * @returns Observable con la respuesta del servidor
     */
    public updateInforme(informe: InformePruebaResponse): Observable<InformePruebaResponseType> {
        if (!informe.id) {
            throw new Error('ID de informe psicotécnico no proporcionado');
        }
        const url = `${this.apiUrlBase}/${informe.id}`;
        return this.http.put<InformePruebaResponse>(url, informe, { observe: 'response' });
    }

}