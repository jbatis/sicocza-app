import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { IDatosEvaluacionResultados } from '../pruebas/evaluacion-resultados/models/evaluacion-resultados.model';

@Injectable({
  providedIn: 'root'
})
export class EvaluacionResultadosService {

  constructor() { }

  private datosEvaluacionResultadosSubject = new BehaviorSubject<IDatosEvaluacionResultados | null>(null);
  public notificaDatosEvaluacionResultados$: Observable<IDatosEvaluacionResultados | null> = this.datosEvaluacionResultadosSubject.asObservable();

  public setDatosEvaluacionResultados(evaluacionResultados: IDatosEvaluacionResultados): void {
    this.datosEvaluacionResultadosSubject.next(evaluacionResultados);
  }

}
