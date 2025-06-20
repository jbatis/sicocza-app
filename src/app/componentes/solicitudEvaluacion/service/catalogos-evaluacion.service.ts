import { inject, Injectable } from '@angular/core';
import { ResponseGenerico } from '../solicitud-evaluacion.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { ComboModel } from '../../commons/models/combo.model';
import { environment } from '../../../../environments/environment';

export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root'
})
export class CatalogoEvaluacionService {

  /**
   * Servicio para obtener los catálogos de la aplicación
   */
  private pathService = 'api/v1/catalogos';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  public getInstituciones(criterio: string): Observable<ComboModel[]> {
    const apiUrl = `${this.apiUrlBase}/instituciones-solicitantes?criterio=${criterio}`;
    return this.http.get<ComboModel[]>(apiUrl);
  }

  public getSolicitantes(idInstitucion: any): Observable<ComboModel[]> {
    const apiUrl = `${this.apiUrlBase}/solicitantes-evaluacion?idInstitucion=${idInstitucion}`;
    return this.http.get<ComboModel[]>(apiUrl);
  }

  public getPuestos(): Observable<ComboModel[]> {
    return this.http.get<ComboModel[]>(`${this.apiUrlBase}/puestos`);
  }

  public getNiveles(): Observable<ComboModel[]> {
    return this.http.get<ComboModel[]>(`${this.apiUrlBase}/niveles`);
  }

  public getUnidadesResponsables(): Observable<ComboModel[]> {
    return this.http.get<ComboModel[]>(`${this.apiUrlBase}/unidades-responsables`);
  }

  public getSedes(): Observable<ComboModel[]> {
    return this.http.get<ComboModel[]>(`${this.apiUrlBase}/sede-evaluacion`);
  }

  getViasSolicitud(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
      { value: 1, label: 'Correo Electrónico'},
      { value: 2, label: 'Oficio' }
    ]
    return of(comboData);
  }

  public getObjetivosEvaluacion(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
        { value : 1, label : "Certificación" },
        { value : 2, label : "Calidad Académica" },
        { value : 3, label : "Acreditación" }
    ]
    return of(comboData);
  }

  public getEstadosCiviles(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
        { value: 1, label: "Soltero(a)" },
        { value: 2, label: "Casado(a)" },
        { value: 3, label: "Unión libre o unión de hecho" },
        { value: 4, label: "Separado(a)" },
        { value: 5, label: "Divorciado(a)" },
        { value: 6, label: "Viudo(a)" }
    ]
    return of(comboData);
  }

  public getEstados(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
        { value: 1, label: "Aguascalientes" },
        { value: 2, label: "Baja California Norte" },
        { value: 3, label: "Baja California Sur" },
        { value: 4, label: "Campeche" },
        { value: 5, label: "Coahuila" },
        { value: 6, label: "Colima" },
        { value: 7, label: "Chiapas" },
        { value: 8, label: "Chihuahua" },
        { value: 9, label: "Ciudad De Mexico" },
        { value: 10, label: "Durango" },
        { value: 11, label: "Guanajuato" },
        { value: 12, label: "Guerrero" },
        { value: 13, label: "Hidalgo" },
        { value: 14, label: "Jalisco" },
        { value: 15, label: "Estado de Mexico" },
        { value: 16, label: "Michoacan" },
        { value: 17, label: "Morelos" },
        { value: 18, label: "Nayarit" },
        { value: 19, label: "Nuevo Leon" },
        { value: 20, label: "Oaxaca" },
        { value: 21, label: "Puebla" },
        { value: 22, label: "Queretaro" },
        { value: 23, label: "Quintana Roo" },
        { value: 24, label: "San Luis Potosi" },
        { value: 25, label: "Sinaloa" },
        { value: 26, label: "Sonora" },
        { value: 27, label: "Tabasco" },
        { value: 28, label: "Tamaulipas" },
        { value: 29, label: "Tlaxcala" },
        { value: 30, label: "Veracruz" },
        { value: 31, label: "Yucatan" },
        { value: 32, label: "Zacatecas" }
    ]
    return of(comboData);
  }

  public getGeneros(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
      { value: 1, label: "Masculino" },
      { value: 2, label: "Femenino" }
    ]
    return of(comboData);
  }

  public getEscolaridades(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
        { value: 1, label: "Primaria" },
        { value: 2, label: "Secundaria" },
        { value: 3, label: "Preparatoria" },
        { value: 4, label: "Licenciatura" },
        { value: 5, label: "Maestría" },
        { value: 6, label: "Doctorado" }
    ]
    return of(comboData);
  }

  public getMotivosEvaluacion(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
        { value: 1, label: "Nuevo ingreso" },
        { value: 2, label: "Reingreso" },
        { value: 3, label: "Permanencia" },
        { value: 4, label: "Vigencia" }
    ]
    return of(comboData);
  }

  public getUnidadesAdministrativas(): Observable<ComboModel[]> {
    const comboData: ComboModel[] = [
        { value: 1, label: "Dirección General" },
        { value: 2, label: "Dirección de Recursos Humanos" },
        { value: 3, label: "Dirección de Finanzas" },
        { value: 4, label: "Dirección de Planeación" }
    ]
    return of(comboData);
  }

}
