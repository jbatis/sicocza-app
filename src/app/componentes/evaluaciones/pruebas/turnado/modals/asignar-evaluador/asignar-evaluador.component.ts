import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'modal-asignar-evaluador',
  imports: [CommonModule, FormsModule],
  templateUrl: './asignar-evaluador.component.html',
  styleUrl: './asignar-evaluador.component.css'
})
export class AsignarEvaluadorComponent {

  public evaluadores = ['Evaluador Núm. 1', 'Evaluador Núm. 2', 'Evaluador Núm. 3', 'Evaluador Núm. 4'];

  public evaluador: any;

  @Output() 
  public cerrar = new EventEmitter<void>();
  
  @Output() 
  public enviarDatos = new EventEmitter<any>();

  public enviarFormulario() {
    this.enviarDatos.emit({});
    this.cerrar.emit();
  }

}
