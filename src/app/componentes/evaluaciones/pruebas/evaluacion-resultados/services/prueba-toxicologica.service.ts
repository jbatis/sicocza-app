import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import {
  Adulterante, EvaluacionToxicologicaDTO, ResultadoAdulteracion,
  ResultadoConfirmatorio, ResultadoRapida, SiNo, Sustancia
} from '../models/toxicologia.model';
import { environment } from '../../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PruebaEvaluacionToxicologicaService {

  private readonly pathService = 'api/v1/prueba-toxicologica';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  // Catálogos (podrías migrarlos a backend si lo prefieres)
  readonly siNo: SiNo[] = ['SI', 'NO'];
  readonly resultadoRapida: ResultadoRapida[] = ['NEGATIVO', 'POSITIVO', 'PENDIENTE'];
  readonly resultadoAdulteracion: ResultadoAdulteracion[] = ['SIN ADULTERACIONES', 'CON ADULTERACIONES'];
  readonly sustancias: Sustancia[] = ['FENTANILO', 'MARIHUANA', 'COCAÍNA', 'BENZODIACEPINAS', 'METANFETAMINA', 'ANFETAMINA'];
  readonly adulterantes: Adulterante[] = ['CREATININA', 'NITRITO', 'GLUTARALDEHIDO', 'PH', 'GRAVEDAD ESPECÍFICA'];
  readonly resultadoConfirmatorio: ResultadoConfirmatorio[] = ['POSITIVO', 'NEGATIVO', 'PENDIENTE'];

  /**
   * @returns Los catálogos necesarios para la evaluación toxicológica
   */
  public getCatalogos() {
    return {
      siNo: this.siNo,
      resultadoRapida: this.resultadoRapida,
      resultadoAdulteracion: this.resultadoAdulteracion,
      sustancias: this.sustancias,
      adulterantes: this.adulterantes,
      resultadoConfirmatorio: this.resultadoConfirmatorio
    };
  }

  /*
  * Actualiza la prueba toxicológica existente
  * @param idPruebaToxicologica Identificador de la prueba toxicológica a actualizar
  * @param payload Datos de la prueba toxicológica a actualizar
  * @returns Observable con la prueba toxicológica actualizada
  */
  public actualizar(idPruebaToxicologica: number | null, payload: EvaluacionToxicologicaDTO): 
  Observable<EvaluacionToxicologicaDTO> {
    if (!idPruebaToxicologica) {
      throw new Error('ID de prueba toxicológica es requerido para actualizar.');
    }
    const url = `${this.apiUrlBase}/update/${idPruebaToxicologica}`;
    return this.http.put<EvaluacionToxicologicaDTO>(url, payload);
  }

  /*
  * Guarda la prueba toxicológica asociada a una captura de cédula
  * @param idCapturaCedula Identificador de la captura de cédula
  * @param payload Datos de la prueba toxicológica a guardar o actualizar
  * @returns Observable con la prueba toxicológica guardada o actualizada
  */
  public guardar(idCapturaCedula: number | null, payload: EvaluacionToxicologicaDTO): 
  Observable<EvaluacionToxicologicaDTO> {
    if (!idCapturaCedula) {
      throw new Error('ID de captura de cédula es requerido');
    }
    const url = `${this.apiUrlBase}/save/${idCapturaCedula}`;
    return this.http.post<EvaluacionToxicologicaDTO>(url, payload);
  }

  /*
  * Obtiene la prueba toxicológica asociada a una captura de cédula
  * @param idCapturaCedula Identificador de la captura de cédula
  * @returns Observable con la prueba toxicológica o null si no existe
  */
  public getPruebaByCapturaCedula(idCapturaCedula: number | null): 
  Observable<EvaluacionToxicologicaDTO | null> {
    if (!idCapturaCedula) {
      return of(null);
    }
    const url = `${this.apiUrlBase}/find/${idCapturaCedula}`;
    return this.http.get<EvaluacionToxicologicaDTO | null>(url);
  }


}
