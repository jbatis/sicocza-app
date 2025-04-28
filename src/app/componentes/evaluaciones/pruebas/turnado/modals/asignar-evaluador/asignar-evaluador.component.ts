import { ComboModel } from './../../../../../commons/models/combo.model';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaseEvaluacionService } from '../../../../service/fase-evaluacion.service';
import { NotificacionService } from '../../../../../commons/notificacion/notificacion.service';

@Component({
  selector: 'modal-asignar-evaluador',
  imports: [CommonModule, FormsModule],
  templateUrl: './asignar-evaluador.component.html',
  styleUrl: './asignar-evaluador.component.css'
})
export class AsignarEvaluadorComponent {

  public evaluadores: ComboModel[] = [];

  public evaluadorSelected: ComboModel | null = null;

  public evaluacion: string | null = '';

  @Output()
  public cerrar = new EventEmitter<void>();

  @Output()
  public enviarDatos = new EventEmitter<ComboModel>();

  public constructor(private faseEvaluacionService: FaseEvaluacionService,
    private toastService: NotificacionService) {
  }

  @Input('evaluacion')
  set setEvaluacion(evaluacion: string | null) {
    this.evaluacion = evaluacion;
    if (this.evaluacion) {
      this.faseEvaluacionService.getEvaluadores(this.evaluacion).subscribe({
        next: (value) => {
          this.evaluadores = value;
        },
        error: (e: any) => {
          console.error(e);
        }
      });
    }
  }

  public enviarFormulario() {
    this.enviarDatos.emit(this.evaluadorSelected as ComboModel);
    this.cerrar.emit();
  }

}
