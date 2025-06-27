import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { IAsignadorInvestigador, IDistribucionSPTurnadoToInvestigador, IInvestigadorToServidorPublico, IServidorPublicoTurnadoToInvestigador } from '../turnado-investigador-model';
import { BehaviorSubject, Observable } from 'rxjs';
import { ResponseGenerico } from '../../solicitudEvaluacion/solicitud-evaluacion.model';

export type ResponseListServidorPublicoTurnadoToInvestigador = HttpResponse<IServidorPublicoTurnadoToInvestigador[]>;
export type ResponseListIInvestigadorToServidorPublico = HttpResponse<IInvestigadorToServidorPublico[]>;
export type ResponseGenericoType = HttpResponse<ResponseGenerico>;

@Injectable({
  providedIn: 'root'
})
export class TurnadoIvestigadorService {

  private pathService = 'api/v1/investigador-antecedentes/turnado';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  protected readonly http = inject(HttpClient);
  // Subject para notificar la distribución de los servidores públicos turnados a investigadores
  // Este Subject se utiliza para emitir cambios en la distribución de los servidores públicos turnados a investigadores.
  // Se inicializa con un objeto vacío de tipo IDistribucionSPTurnadoToInvestigador.
  private distribucionSPTurnadoToInvestigadorSubject = new BehaviorSubject<IDistribucionSPTurnadoToInvestigador>({});
  private cambioCifrasSubject = new BehaviorSubject<boolean>(false);
  // Observable que permite a otros componentes suscribirse a los cambios en la distribución de los servidores públicos turnados a investigadores.
  public distribucionSPTurnadoToInvestigador$: Observable<IDistribucionSPTurnadoToInvestigador> = this.distribucionSPTurnadoToInvestigadorSubject.asObservable();
  public cambioCifras$: Observable<boolean> = this.cambioCifrasSubject.asObservable();

  constructor() { }

  /**
   * Permite realizar y/o notificar el listado de la distribución de los servidores públicos turnados a investigadores.
   * @param distribucion Distribución de los servidores públicos turnados a investigadores.
   */
  public doNotificaDistribucionSPTurnado(distribucion: IDistribucionSPTurnadoToInvestigador) {
    this.distribucionSPTurnadoToInvestigadorSubject.next(distribucion);
  }

  /**
   * Notifica un cambio en las cifras de tareas turnadas.
   * Este método se utiliza para notificar a los componentes suscritos que ha habido un cambio en las cifras de tareas turnadas.
   * @param cambio Indica si ha habido un cambio en las cifras (true) o no (false).
   */
  public notificarCambioCifras(cambio: boolean): void {
    this.cambioCifrasSubject.next(cambio);
  }

  /**
   * Obtiene el listado de pruebas turnadas a investigadores para su evaluación.
   * @returns Observable con la lista de servidores públicos turnados a investigadores.
   */
  public getPruebasListasToProcesarTurnado(): Observable<ResponseListServidorPublicoTurnadoToInvestigador> {
    const apiUrl = `${this.apiUrlBase}`;
    return this.http.get<IServidorPublicoTurnadoToInvestigador[]>(apiUrl, { observe: 'response'});
  }

  /**
   * Obtiene el listado de investigadores disponibles para asignar a un servidor público.
   * @param rfc RFC del servidor público.
   * @returns Observable con la lista de investigadores disponibles.
   */
  public getInvestigadoresToServidoresPublicos(): Observable<ResponseListIInvestigadorToServidorPublico> {
    const apiUrl = `${this.apiUrlBase}/investigadores`;
    return this.http.get<IInvestigadorToServidorPublico[]>(apiUrl, { observe: 'response'});
  }

  /**
   * Asigna un investigador a uno o más servidores públicos.
   * @param asignadorInvestigador Objeto que contiene el investigador y los IDs de las solicitudes de evaluación.
   * @returns Observable con la respuesta del servidor.
   */
  public doAsignaInvestigadorToServidoresPublicos(asignadorInvestigador:IAsignadorInvestigador): Observable<ResponseGenericoType> {
    const apiUrl = `${this.apiUrlBase}/asigna-investigador-sp`;
    return this.http.put<ResponseGenerico>(apiUrl, asignadorInvestigador, { observe: 'response' });
  }

}
