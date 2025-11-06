import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, of, throwError } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { ImageKey, IMG_LIMIT_BYTES, PruebaSocioeconomicaDTO, SocioeconomicaTextosDTO } from '../models/socioeconomica.models';

export interface ValidationIssue {
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

@Injectable({ providedIn: 'root' })
export class SocioeconomicaService {

  private readonly pathService = 'api/v1/prueba-socioeconomica';
  private readonly apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);

  constructor() { }

  /**
   * POST /imagenes/{capturaCedulaId}
   * Subida individual de una imagen (update).
   * Debe devolver el ID del documento creado.
   */
  public doInsertImageSocieconomica(idCapturaCedula: number | null, tipo: ImageKey, file: File): 
  Observable<{ idDocumento: number }> {
    if (!idCapturaCedula) {
      throw new Error('ID de captura de cédula es requerido');
    }
    const form = new FormData();
    form.append('file', file);
    form.append('tipo', tipo);
    let url = `${this.apiUrlBase}/imagenes/${idCapturaCedula}`;
    return this.http.post<{ idDocumento: number }>(url, form);
  }

  /**
   * GET /by-captura/{capturaCedulaId}
   * Si el backend responde 404 -> devolvemos null (no encontrada).
   */
  public getPruebaSocioeconomicaByCapturaCedula(idCapturaCedula: number): Observable<PruebaSocioeconomicaDTO|null> {
    if (!idCapturaCedula) {
      throw new Error('ID de captura de cédula es requerido');
    }
    const url = `${this.apiUrlBase}/by-captura/${idCapturaCedula}`;
    return this.http.get<PruebaSocioeconomicaDTO>(url).
      pipe(
        catchError((err: HttpErrorResponse) => {
          if (err.status === 404) 
            return of(null);
          return throwError(() => err);
        })
      );
  }

  /**
   * Primer insert: guarda textos + imágenes en un solo multipart/form-data
   * Debe devolver los IDs de cada imagen creada (para poder actualizarlas individualmente después).
   */
  public createAll(idCapturaCedula: number | null, payload: {
    textos: SocioeconomicaTextosDTO;
    imagenesFiles: Partial<Record<ImageKey, File>>;
  }): Observable<PruebaSocioeconomicaDTO> {
    const form = new FormData();
    form.append('idCapturaCedula', idCapturaCedula ? idCapturaCedula.toString() : '');
    // Textos como JSON string
    form.append('textos', new Blob([JSON.stringify(payload.textos)], { type: 'application/json' }));
    // Imágenes (opcionales)
    Object.entries(payload.imagenesFiles).forEach(([key, file]) => {
      if (file) form.append(key, file); // field name = ImageKey
    });
    return this.http.post<PruebaSocioeconomicaDTO>(`${this.apiUrlBase}`, form);
  }

  /**
   * Update solo de textos (las imágenes NO se actualizan aquí).
   */
  public updateTextos(id: number | null, textos: SocioeconomicaTextosDTO): Observable<PruebaSocioeconomicaDTO> {
    if (!id) {
      throw new Error('ID de prueba socioeconómica es requerido');
    }
    const form = new FormData();
    form.append('textos', new Blob([JSON.stringify(textos)], { type: 'application/json' }));
    return this.http.put<PruebaSocioeconomicaDTO>(`${this.apiUrlBase}/${id}/textos`, form);
  }

  /**
   * Validación (requeridos y longitudes) – se pide que viva en el servicio.
   */
  public validateFormValues(values: SocioeconomicaTextosDTO): ValidationResult {
    const issues: ValidationIssue[] = [];
    const checkRequired = (field: keyof SocioeconomicaTextosDTO, label: string) => {
      if (!values[field] || !values[field].trim()) {
        issues.push({ field: label, message: `El campo "${label}" es obligatorio.` });
      }
    };
    const checkMax = (field: keyof SocioeconomicaTextosDTO, label: string, max: number) => {
      if (values[field] && values[field].length > max) {
        issues.push({ field: label, message: `El campo "${label}" supera el máximo de ${max} caracteres.` });
      }
    };

    // Requeridos
    checkRequired('entornoSocialObservaciones', 'Entorno Social / Observaciones');
    checkRequired('infoAcademicaObservaciones', 'Información Académica / Observaciones');
    checkRequired('infoLaboralObservaciones', 'Información Laboral / Observaciones');
    checkRequired('ingresos', 'Análisis Económico / Ingresos');
    checkRequired('gastos', 'Análisis Económico / Gastos');
    checkRequired('relIngresoGasto', 'Análisis Económico / Relación Ingreso / Gasto');
    checkRequired('activosInmuebles', 'Análisis Económico / Activos - Bienes inmuebles');
    checkRequired('activosVehiculos', 'Análisis Económico / Activos - Vehículos');
    checkRequired('activosCuentas', 'Análisis Económico / Activos - Cuentas');
    checkRequired('activosNegocios', 'Análisis Económico / Activos - Negocios');
    checkRequired('activosOtros', 'Análisis Económico / Activos - Otros activos');
    checkRequired('pasivos', 'Análisis Económico / Pasivos');
    checkRequired('observacionesEco', 'Análisis Económico / Observaciones');
    checkRequired('conclusionesObservaciones', 'Conclusiones / Observaciones');

    // Longitudes
    const limit = {
      entornoSocialObservaciones: 5000,
      infoAcademicaObservaciones: 3000,
      infoLaboralObservaciones: 3000,
      ingresos: 5000,
      gastos: 5000,
      relIngresoGasto: 3000,
      activosInmuebles: 3000,
      activosVehiculos: 3000,
      activosCuentas: 3000,
      activosNegocios: 3000,
      activosOtros: 3000,
      pasivos: 3000,
      observacionesEco: 3000,
      conclusionesObservaciones: 3000,
    } as const;

    (Object.keys(limit) as (keyof typeof limit)[]).forEach((k) => {
      checkMax(k, k, limit[k]);
    });

    return { valid: issues.length === 0, issues };
  }

  /**
   * Valida un archivo en base a extensiones y tamaño.
   * @param file Archivo a validar
   * @param allowedExts Lista de extensiones permitidas (sin punto, minúsculas)
   * @param sizeLimit Límite en bytes (por defecto 500 KB)
   * @returns Mensaje de error o null si es válido
   */
  public validateImageFile(
    file: File,
    allowedExts: string[] = ['jpg', 'jpeg', 'png'],
    sizeLimit: number = IMG_LIMIT_BYTES
  ): string | null {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !allowedExts.includes(ext)) {
      return `Solo se permiten formatos: ${allowedExts.join(', ').toUpperCase()}.`;
    }
    if (file.size > sizeLimit) {
      return `El archivo excede el límite de ${Math.round(sizeLimit / 1024)} KB.`;
    }
    return null;
  }


}