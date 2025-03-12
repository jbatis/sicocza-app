import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TurnadoShareDataService {

  private _prueba: string = '';

  set prueba(prueba: string) {
    this._prueba = prueba;
  }

  get prueba(): string {
    return this._prueba;
  }

}