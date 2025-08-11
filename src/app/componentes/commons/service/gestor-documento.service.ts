import { HttpClient, HttpResponse } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../../environments/environment";

export interface DocumentoDto {
    id: number;
    nombreOriginal: string;
    tipoContenido: string;
    moduloAplicado: string;
}

@Injectable({
  providedIn: 'root'
})
export class GestorDocumentoService {

    private pathService = 'api/v1/gestor-documentos';
    private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

    protected readonly http = inject(HttpClient);

    constructor() { }

    /**
     * Descarga un archivo por su ID.
     * @param idDocumento - ID del documento a descargar.
     * @returns Observable con la respuesta del servidor.
     */
    public doDescargarDocumento(idDocumento: number): Observable<HttpResponse<Blob>> {
        return this.http.get(`${this.apiUrlBase}/${idDocumento}/consulta`, {
            responseType: 'blob',
            observe: 'response'
        });
    }
  
    /**
     * Extrae el nombre del archivo del encabezado Content-Disposition.
     * @param disposition El valor del encabezado Content-Disposition.
     * @returns El nombre del archivo o null si no se encuentra.
     */
    public getFileNameFromDisposition(disposition: string | null): string | null {
        if (!disposition) return null;
        const filenameRegex = /filename="(.+?)"/;
        const matches = filenameRegex.exec(disposition);
        return matches?.[1] || null;
    }

    /**
     * Carga un nuevo documento.
     * @param archivo - El archivo a cargar.
     * @returns Observable con el DocumentoDto del archivo cargado.
     */
    public doActualizarDocumento(idDocumento: number, archivo: File): Observable<DocumentoDto> {
        const formData = new FormData();
        formData.append('archivo', archivo);
        
        return this.http.put<DocumentoDto>(
            `${this.apiUrlBase}/${idDocumento}/actualizar`,
            formData
        );
    }

    /**
     * Elimina un documento por su ID.
     * @param idDocumento - ID del documento a eliminar.
     * @returns Observable con la respuesta HTTP completa para manejar diferentes códigos de estado.
     */
    public doEliminarDocumento(idDocumento: number): Observable<HttpResponse<void>> {
        return this.http.delete<void>(
            `${this.apiUrlBase}/${idDocumento}/eliminar`,
            { observe: 'response' }
        );
    }

}