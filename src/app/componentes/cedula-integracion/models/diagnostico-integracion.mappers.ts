// src/app/core/api/diagnostico-integracion.mappers.ts
import { DiagnosticoIntegracionDTO, CriterioDTO, RecomendacionDTO, DiagnosticoIntegracionParserDTO } from './resultados-integracion-cedula.model';

export interface ComboModel { value: number; label: string; }

export interface CriterioItemUI {
  criterioGeneral: number | '';
  criterioEspecifico: number | '';
  minutoHallazgo: string; // "MM:SS"
}

export interface RecomendacionItemUI {
  recomendacion: number | '';
}

// ===== UI -> DTO =====
export function buildDiagnosticoDTOFromUI(
  riesgoSeleccionado: number | '',
  criteriosUI: CriterioItemUI[],
  recomendacionesUI: RecomendacionItemUI[],
  criteriosGenerales: ComboModel[],
  criteriosEspecificos: ComboModel[],
  recomendacionesCat: ComboModel[]
): DiagnosticoIntegracionParserDTO {
  const idResultadoIntegral = Number(riesgoSeleccionado);
  const dsResultadoIntegral = resolveLabel(criteriosRiesgoPreset(), idResultadoIntegral) || '';

  const detalles: CriterioDTO[] = criteriosUI.map(c => {
    const idGen = Number(c.criterioGeneral);
    const idEsp = Number(c.criterioEspecifico);
    return {
      id: null,
      idCriterioGeneral: idGen,
      dsCriterioGeneral: resolveLabel(criteriosGenerales, idGen) || '',
      idCriterioEspecifico: idEsp,
      dsCriterioEspecifico: resolveLabel(criteriosEspecificos, idEsp) || '',
      minutoHallazgo: (c.minutoHallazgo || '').trim()
    };
  });

  const recomendaciones: RecomendacionDTO[] = recomendacionesUI.map(r => {
    const idRec = Number(r.recomendacion);
    return {
      id: null,
      idRecomendacion: idRec,
      dsRecomendacion: resolveLabel(recomendacionesCat, idRec) || ''
    };
  });

  return {
    idDiagnosticoIntegral: null,
    idResultadoIntegral,
    dsResultadoIntegral,
    detallesCriterioIntegrales: detalles,
    diagnoRecomendaIntegrales: recomendaciones
  };
}

// ===== DTO -> UI (para cargar en la pantalla) =====
export function buildUIFromDiagnosticoDTO(dto: DiagnosticoIntegracionParserDTO): {
  riesgoSeleccionado: number;
  criteriosUI: CriterioItemUI[];
  recomendacionesUI: RecomendacionItemUI[];
} {
  return {
    riesgoSeleccionado: dto.idResultadoIntegral,
    criteriosUI: dto.detallesCriterioIntegrales.map(c => ({
      criterioGeneral: c.idCriterioGeneral ?? '',
      criterioEspecifico: c.idCriterioEspecifico ?? '',
      minutoHallazgo: c.minutoHallazgo || ''
    })),
    recomendacionesUI: dto.diagnoRecomendaIntegrales.map(r => ({
      recomendacion: r.idRecomendacion ?? ''
    }))
  };
}

// ===== Utils =====
function resolveLabel(options: ComboModel[], value: number): string | null {
  return options.find(o => o.value === value)?.label ?? null;
}

/** Si quieres que salga de un catálogo, cambia esta función */
function criteriosRiesgoPreset(): ComboModel[] {
  return [
    { value: 1, label: 'BAJO' },
    { value: 2, label: 'MEDIO' },
    { value: 3, label: 'ALTO' }
  ];
}
