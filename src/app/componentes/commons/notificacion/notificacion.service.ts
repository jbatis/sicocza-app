import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface Toast {
  id: number;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class NotificacionService {

  // Define el subject, el observable que permite mandar el mensaje.
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  public toasts$ = this.toastsSubject.asObservable();

  // Identificador unico de la notificación.
  private idCounter = 0;

  // Obtenemos el titulo en base al tipo de notificación.
  private getTitle(type: 'success' | 'warning' | 'error'): string {
    switch (type) {
      case 'success': return '¡Éxito!';
      case 'warning': return '¡Advertencia!';
      case 'error': return '¡Error!';
      default: return '';
    }
  }

  /**
   * Permite la creación  y visualización de la notifiación solicitada.
   * @param message 
   * @param type 
   */
  public show(message: string, type: 'success' | 'warning' | 'error') {
    // Incrementamos el identificador unico que se asocia a la notificación en curso.
    const id = this.idCounter++; 
    const newToast: Toast = { id, title: this.getTitle(type), message, type };
    // realizamos la notificación a los demás subscritos.
    this.toastsSubject.next([...this.toastsSubject.value, newToast]);

    // Elimina el toast después de 5 segundos
    setTimeout(() => this.dismiss(id), 5000);
  }

  /**
   * Cerramos la notificación en base al ID.
   * @param id 
   */
  public dismiss(id: number) {
    this.toastsSubject.next(this.toastsSubject.value.filter(toast => toast.id !== id));
  }
}
