import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NotificacionService } from './notificacion.service';

@Component({
  selector: 'app-notificacion',
  imports: [CommonModule],
  templateUrl: './notificacion.component.html',
  styleUrl: './notificacion.component.css'
})
export class NotificacionComponent {

  private toastService = inject(NotificacionService);
  public toasts = signal<{ id: number, title: string, message: string, type: 'success' | 'warning' | 'error' }[]>([]);

  constructor() {
    this.toastService.toasts$.subscribe(toasts => this.toasts.set(toasts));
  }

  public getToastClass(type: 'success' | 'warning' | 'error') {
    return {
      'toast-success': type === 'success',
      'toast-warning': type === 'warning',
      'toast-error': type === 'error'
    };
  }

  public dismiss(id: number) {
    this.toastService.dismiss(id);
  }

}
