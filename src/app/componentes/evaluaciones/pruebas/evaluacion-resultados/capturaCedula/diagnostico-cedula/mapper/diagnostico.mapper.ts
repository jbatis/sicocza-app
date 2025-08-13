import { PruebaEnum } from '../../../../../../commons/enums/fase-evaluacion.enum';
import {
  CriterioIn,
  CreateDiagnosticoRequest,
  CriterioItemUI,
  RecomendacionItemUI,
} from '../../../models/diagnostico.models';

/**
 * Mapea los datos del formulario de diagnóstico a la estructura esperada por el backend.
 * @param riesgoSeleccionado - ID del nivel de riesgo seleccionado.
 * @param listaCriterios - Lista de criterios ingresados por el usuario.
 * @param listaRecomendaciones - Lista de recomendaciones seleccionadas por el usuario.
 * @param prueba - Tipo de prueba (enum).
 * @returns Objeto CreateDiagnosticoRequest listo para enviar al backend.
 */
export function buildCreateDiagnosticoRequestFromUI(
    idPruebaPsicologica: number,
    riesgoSeleccionado: number | '',
    listaCriterios: CriterioItemUI[],
    listaRecomendaciones: RecomendacionItemUI[],
    prueba: PruebaEnum): CreateDiagnosticoRequest {

    // Validación del riesgo seleccionado
    if (riesgoSeleccionado === '' || riesgoSeleccionado <= 0) {
        throw new Error('nivelRiesgoId inválido');
    }

    // Validación de la prueba
    const criterios: CriterioIn[] = (listaCriterios || [])
        .filter(c => c.criterioGeneral !== '' && c.criterioEspecifico !== '' && !!(c.minutoHallazgo || '').trim())
        .map(c => ({
        criterioGeneralId: Number(c.criterioGeneral),
        criterioEspecificoId: Number(c.criterioEspecifico),
        minutoHallazgo: (c.minutoHallazgo || '').trim(), // Formato validado en tu componente
        }));

    // Validación de criterios
    const recomendaciones: number[] = (listaRecomendaciones || [])
        .filter(r => r.recomendacion !== '')
        .map(r => Number(r.recomendacion));

    return {
        idPruebaPsicologica,
        nivelRiesgoId: Number(riesgoSeleccionado),
        prueba,
        criterios,
        recomendaciones,
    };
}
