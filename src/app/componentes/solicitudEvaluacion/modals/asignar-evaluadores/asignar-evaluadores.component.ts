import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Evaluation {
  id: number;
  phase: string;
  location: string;
  date: string;
  time: string;
  evaluador: string;
}

@Component({
  selector: 'modal-asignar-evaluadores',
  imports: [CommonModule, FormsModule],
  templateUrl: './asignar-evaluadores.component.html',
  styleUrl: './asignar-evaluadores.component.css'
})
export class AsignarEvaluadoresComponent {

  @Output() 
  public cerrar = new EventEmitter<void>();
  
  @Output() 
  public enviarDatos = new EventEmitter<any>();

  public evaluadores = ['Evaluador Núm. 1', 'Evaluador Núm. 2', 'Evaluador Núm. 3', 'Evaluador Núm. 4'];

  public evaluations: Evaluation[] = [
    { id: 1, phase: 'Psicotécnica', location: 'La Virgen', date: '02-02-2025', time: '07:00 a.m.', evaluador: '' },
    { id: 2, phase: 'Psicológica', location: 'La Virgen', date: '02-02-2025', time: '10:00 a.m.', evaluador: '' },
    { id: 3, phase: 'Socioeconómica', location: 'La Virgen', date: '02-02-2025', time: '01:00 p.m.', evaluador: '' },
    { id: 4, phase: 'Toxicológica', location: 'La Virgen', date: '02-02-2025', time: '04:00 p.m', evaluador: '' },
    { id: 5, phase: 'Médica', location: 'La Virgen', date: '03-02-2025', time: '07:00 a.m', evaluador: '' }
  ];


  public enviarFormulario() {
    this.enviarDatos.emit({});
    this.cerrar.emit();
  }

}
