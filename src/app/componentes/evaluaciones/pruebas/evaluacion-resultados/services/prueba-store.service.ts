import { Injectable, signal } from "@angular/core";
import { FaseEvaluacionEnum } from "../../../../commons/enums/fase-evaluacion.enum";

export interface PruebaState {
  id: number | null;
  prueba: FaseEvaluacionEnum | null;
}

@Injectable()
export class PruebaStore {
    // Estado privado de la prueba psicológica
    private readonly _pruebaState = signal<PruebaState | null>(null);

    // Estado de solo lectura
    readonly pruebaState = this._pruebaState.asReadonly();

    // Actualiza el estado de la prueba psicológica
    setPruebaState(pruebaState: PruebaState | null) { 
        this._pruebaState.set(pruebaState); 
    }

    // Limpia el estado de la prueba psicológica
    clear() { 
        this._pruebaState.set(null); 
    }

}