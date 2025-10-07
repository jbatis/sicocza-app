import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComboModel } from '../../../commons/models/combo.model';
import { FaseTurnadaForm } from '../../models/fase-turnada-model';

@Component({
  selector: 'modal-evaluador-fase',
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-evaluador-fase.component.html',
  styleUrl: './modal-evaluador-fase.component.css'
})
export class ModalEvaluadorFaseComponent {

  //public evaluadores: ComboModel[] = [];
  public evaluadores: FaseTurnadaForm[] = [];
  public evaluadorSelected: FaseTurnadaForm | null = null;
  public evaluacion: string | null = '';

  @Output()
  public cerrar = new EventEmitter<void>();

  @Output()
  public enviarDatos = new EventEmitter<FaseTurnadaForm>();

  public constructor() {
  }

  public enviarFormulario() {
    this.enviarDatos.emit(this.evaluadorSelected as FaseTurnadaForm);
    this.cerrar.emit();
  }

  @Input({ alias: 'evaluadores', required: true })
  set setEvaluadores(evaluadores: FaseTurnadaForm[]) {
    this.evaluadores = evaluadores;
  }

}
