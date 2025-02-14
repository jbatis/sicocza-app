import { CommonModule, Location } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificacionComponent } from '../../../commons/notificacion/notificacion.component';
import { ConfirmacionComponent } from '../../../commons/confirmacion/confirmacion.component';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';

interface Evaluation {
  id: number;
  phase: string;
  location: string;
  date: string;
  time: string;
  evaluador: string;
}

@Component({
  selector: 'app-reprogramar',
  imports: [CommonModule, FormsModule, NotificacionComponent, ConfirmacionComponent],
  templateUrl: './reprogramar.component.html',
  styleUrl: './reprogramar.component.css'
})
export class ReprogramarComponent {

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  private toastService = inject(NotificacionService);

  public sedes = ['Central', 'La Virgen'];

  public evaluadores = ['Evaluador Núm. 1', 'Evaluador Núm. 2', 'Evaluador Núm. 3', 'Evaluador Núm. 4'];

  constructor(private location: Location) { }

  

  evaluations: Evaluation[] = [
    { id: 1, phase: 'Psicotécnica', location: 'Central', date: new Date().toISOString().split('T')[0], time: '07:00', evaluador: 'Evaluador Núm. 1' },
    { id: 2, phase: 'Psicológica', location: 'Central', date: new Date().toISOString().split('T')[0], time: '09:00', evaluador: 'Evaluador Núm. 1' },
    { id: 3, phase: 'Socioeconómica', location: 'Central', date: new Date().toISOString().split('T')[0], time: '11:00', evaluador: 'Evaluador Núm. 2' },
    { id: 4, phase: 'Toxicológica', location: 'La Virgen', date: new Date().toISOString().split('T')[0], time: '13:00', evaluador: 'Evaluador Núm. 3' },
    { id: 5, phase: 'Médica', location: 'La Virgen', date: new Date().toISOString().split('T')[0], time: '15:00', evaluador: 'Evaluador Núm. 4' }
  ];

  async doGuardaPrograma() {
    const confirmed = await this.confirmDialog.confirm('¿Estás seguro de guardar la programación?');
    if (confirmed) {
      this.toastService.show('Progamación guardada correctamente!', 'success');
    } else {
      console.log('Operación cancelada');
    }
  }

  regresar() {
    this.location.back();
  }


}
