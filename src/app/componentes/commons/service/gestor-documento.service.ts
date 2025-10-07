import { HttpClient, HttpHeaders, HttpResponse } from "@angular/common/http";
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
        const url = `${this.apiUrlBase}/${idDocumento}/consulta`;
        return this.http.get(url, {
            responseType: 'blob',
            observe: 'response',
            // configuramos para no tener caché
            params: { _: Date.now().toString() },
            headers: new HttpHeaders({ 'ngsw-bypass': 'true', 'Cache-Control': 'no-cache' })
        });
    }

    /**
     * Extrae el nombre del archivo del encabezado Content-Disposition.
     * @param disposition El valor del encabezado Content-Disposition.
     * @returns El nombre del archivo o null si no se encuentra.
     */
    public getFileNameFromDisposition(disposition: string | null): string | null {
        if (!disposition) 
            return null;
        const filenameStarMatch = /filename\*\s*=\s*(?:UTF-8'')?([^;]+)/i.exec(disposition);
        if (filenameStarMatch?.[1]) {
            try {
                // quitar posibles comillas
                const raw = filenameStarMatch[1].trim().replace(/^"(.*)"$/, '$1');
                return decodeURIComponent(raw);
            } catch {
                // si falla decodeURIComponent, regresamos tal cual (sin romper)
                return filenameStarMatch[1].trim().replace(/^"(.*)"$/, '$1');
            }
        }

        const filenameMatch = /filename\s*=\s*"([^"]+)"/i.exec(disposition) ?? /filename\s*=\s*([^;]+)/i.exec(disposition);
        if (filenameMatch?.[1]) {
            return filenameMatch[1].trim().replace(/^"(.*)"$/, '$1');
        }
        return null;
    }

    /**
     * Sanitiza un nombre de archivo, reemplazando caracteres no válidos.
     * @param name El nombre del archivo a sanitizar.
     * @param fallback Valor por defecto si el nombre es vacío.
     * @returns El nombre sanitizado.
     */
    public sanitizeFilename(name: string, fallback = 'archivo'): string {
        const clean = (name || fallback)
        .replace(/[/\\?%*:|"<>]/g, '_') // caracteres no válidos en fs
        .trim();
        return clean || fallback;
    }

    /**
     * Obtiene la extensión de un archivo a partir de su tipo MIME.
     * @param mime El tipo MIME del archivo.
     * @returns La extensión del archivo o 'bin' si no se encuentra.
     */
    public extensionFromMime(mime: string | null): string {
        const map: Record<string, string> = {
        'application/pdf': 'pdf',
        'application/msword': 'doc',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
        'application/vnd.ms-excel': 'xls',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
        'application/zip': 'zip',
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/gif': 'gif',
        'text/plain': 'txt',
        'application/json': 'json',
        'application/octet-stream': 'bin'
        };
        return mime && map[mime] ? map[mime] : 'bin';
    }

    /**
     * Resuelve el nombre de un archivo a partir de su encabezado y tipo MIME.
     * @param disposition El encabezado Content-Disposition.
     * @param mime El tipo MIME del archivo.
     * @returns El nombre del archivo resuelto.
     */
    public resolveFilename(disposition: string | null, mime: string | null): string {
        const fromHeader = this.getFileNameFromDisposition(disposition);
        if (fromHeader) return this.sanitizeFilename(fromHeader, 'archivo');

        const ext = this.extensionFromMime(mime);
        return `archivo.${ext}`;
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