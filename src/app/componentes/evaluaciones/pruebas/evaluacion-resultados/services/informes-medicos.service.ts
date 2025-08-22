import { HttpClient, HttpResponse } from "@angular/common/http";
import { InformePruebaResponse } from "../models/informe-prueba-response.model";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../../environments/environment";
import { Observable } from "rxjs";

export type InformePruebaResponseType = HttpResponse<InformePruebaResponse>;

@Injectable({
  providedIn: 'root'
})
export class InformesMedicosService {

    private readonly pathService = 'api/v1/informes-medicos';
    private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

    protected readonly http = inject(HttpClient);

    constructor() { }

    /**
     * Obtiene el informe médico por ID de prueba médica
     * @param idPruebaMedica - ID de la prueba médica
     * @returns Observable con el informe médico
     */
    public getInformeMedico(idPruebaMedica: number): Observable<InformePruebaResponse> {
        const url = `${this.apiUrlBase}/by-prueba/${idPruebaMedica}`;
        return this.http.get<InformePruebaResponse>(url);
    }

    /**
     * Guarda o actualiza el informe médico
     * @param informe - Objeto con los datos del informe médico
     * @returns Observable con la respuesta del servidor
     */
    public saveInformeMedico(informe: InformePruebaResponse): Observable<InformePruebaResponseType> {
        const url = `${this.apiUrlBase}`;
        return this.http.post<InformePruebaResponse>(url, informe, { observe: 'response' });
    }

    /**
     * Actualiza un informe médico existente
     * @param informe - Objeto con los datos del informe médico
     * @returns Observable con la respuesta del servidor
     */
    public updateInformeMedico(informe: InformePruebaResponse): Observable<InformePruebaResponseType> {
        if (!informe.id) {
            throw new Error('ID de informe médico no proporcionado');
        }
        const url = `${this.apiUrlBase}/${informe.id}`;
        return this.http.put<InformePruebaResponse>(url, informe, { observe: 'response' });
    }

}