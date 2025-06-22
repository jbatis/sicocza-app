import { Injectable } from '@angular/core';
import { ISolicitudFaseEvaluacion } from '../../evaluaciones.models';

@Injectable({
  providedIn: 'root'
})
export class TurnadoShareDataService {

  private _idTipoPrueba: number = 0;
  private _prueba: string = '';

  set prueba(prueba: string) {
    this._prueba = prueba;
  }
  get prueba(): string {
    return this._prueba;
  }

  set idTipoPrueba(idTipoPrueba: number) {
    this._idTipoPrueba = idTipoPrueba;
  } 
  get idTipoPrueba(): number {
    return this._idTipoPrueba;
  }
}