import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../../environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { BehaviorSubject, Observable } from "rxjs";
import { PruebaPsicologica, PruebaPsicologicaDetalleDTO, PruebaPsicologicaDTO, PruebaPsicologicaSimpleDTO } from "../models/evaluacion-pruebas.models";
import { ResponseGenerico } from "../../../../solicitudEvaluacion/solicitud-evaluacion.model";

export type ResponseGenericoType = HttpResponse<ResponseGenerico>;
export type PruebaPsicologicaSimpleType = HttpResponse<PruebaPsicologicaSimpleDTO>;
export type PruebaPsicologicaDetalleType = HttpResponse<PruebaPsicologicaDetalleDTO>;
export type PruebaPsicologicaDTOType = HttpResponse<PruebaPsicologicaDTO>;

@Injectable({
  providedIn: 'root'
})
export class PruebaPsicologicaService {

    private readonly pathService = 'api/v1/prueba-psicologica';
    private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

    protected readonly http = inject(HttpClient);

    private dataPruebaPsicologicaSubject = new BehaviorSubject<{ idPruebaPsicologica: number | null }>({ idPruebaPsicologica: null });
    public doCambioPruebaPsicologica$: Observable<{ idPruebaPsicologica: number | null }> = this.dataPruebaPsicologicaSubject.asObservable();
    /**
     * Establece el ID de la prueba psicológica para la comunicación entre componentes
     * @param idPruebaPsicologica - ID de la prueba psicológica
     */
    public setDataPruebaPsicologica(idPruebaPsicologica: number | null): void {
        this.dataPruebaPsicologicaSubject.next({ idPruebaPsicologica });
    }

    constructor() { }

    /**
     * Guarda los resultados de la prueba psicológica
     * @param payload Objeto con los datos de la prueba psicológica
     * @returns Observable con la respuesta del servidor
     */
    public doSavePruebaPsicologica(payload: PruebaPsicologica): Observable<ResponseGenericoType> {
        const formData = new FormData();
        formData.append('data', JSON.stringify(payload));
        formData.append('coeficienteArchivo', payload.coeficienteIntelectual.archivo);
        formData.append('proyectivaArchivo', payload.proyectiva.archivo);
        formData.append('estructuradaArchivo', payload.estructurada.archivo);
        payload.otras.forEach((fila, index) => {
            formData.append('otrasArchivos', fila.archivo);
        });
        const url = `${this.apiUrlBase}`;
        return this.http.post<ResponseGenerico>(url, formData, { observe: 'response' });
    }

    /**
     * Obtiene una prueba psicológica por ID de captura de cédula
     * @param idCapturaCedula - ID de la captura de cédula
     * @returns Observable con los datos de la prueba psicológica
     */
    public getPruebaPsicologicaPorCapturaCedula(idCapturaCedula: number): Observable<PruebaPsicologicaDTO> {
        const url = `${this.apiUrlBase}/${idCapturaCedula}`;
        return this.http.get<PruebaPsicologicaDTO>(url);
    }

    /**
     * Elimina un detalle de la sección "otras" de una prueba psicológica
     * @param idDetalle - ID del detalle a eliminar
     * @returns Observable con la respuesta genérica del servidor
     */
    public doEliminarDetalleOtra(idDetalle: number): Observable<ResponseGenericoType> {
        const url = `${this.apiUrlBase}/eliminar-detalle/${idDetalle}`;
        return this.http.post<ResponseGenerico>(url, null, { observe: 'response' });
    }

    /**
     * Guarda un detalle de la sección "otras" de una prueba psicológica
     * @param idPrueba - ID de la prueba psicológica
     * @param payload - Detalle a guardar
     * @param archivo - Archivo asociado al detalle
     * @returns Observable con la respuesta del servidor
     */
    public doSavePruebaPsicologicaDetalle(idPrueba: number, payload: PruebaPsicologicaSimpleDTO, archivo: File): 
    Observable<PruebaPsicologicaSimpleType> {
        const url = `${this.apiUrlBase}/${idPrueba}/guardar-detalle`;
        const formData = new FormData();
        formData.append('data', JSON.stringify(payload));
        formData.append('archivo', archivo);
        return this.http.post<PruebaPsicologicaSimpleDTO>(url, formData, { observe: 'response' });
    }

    /**
     * Actualiza un detalle de la sección "otras" de una prueba psicológica
     * @param payload - Detalle a actualizar
     * @returns Observable con la respuesta del servidor
     */
    public doUpdatePruebaPsicologicaDetalle(payload: PruebaPsicologicaDetalleDTO):
    Observable<ResponseGenericoType> {
        const url = `${this.apiUrlBase}/doActualizar-detalle`;
        return this.http.put<ResponseGenerico>(url, payload, { observe: 'response' });
    }

    public doInitPruebaPsicologica(idCapturaCedula: number): Observable<PruebaPsicologicaDTOType> {
        const url = `${this.apiUrlBase}/${idCapturaCedula}/guardar-prueba-psicologica`;
        return this.http.post<PruebaPsicologicaDTO>(url, { idCapturaCedula }, { observe: 'response' });
    }
}