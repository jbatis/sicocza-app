import { Injectable } from "@angular/core";
import { environment } from "../../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { CancelacionSolicitudRequest } from "../models/cancelacion-solicitud.models";


@Injectable({
  providedIn: 'root'
})
export class CancelacionSolicitudService {

    /**
     * Servicio para obtener información común de la aplicación
     */
    private pathService = 'api/v1/cancelaciones-solicitud';
    private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;
    
    constructor(private http: HttpClient) {}

    public doCancelaSolicitud(cancelacionSolicitud: CancelacionSolicitudRequest) {
      const url = `${this.apiUrlBase}`;
      return this.http.post(url, cancelacionSolicitud);
    }


}