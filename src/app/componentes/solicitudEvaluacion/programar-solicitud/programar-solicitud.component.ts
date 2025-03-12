import { CommonModule, Location } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificacionComponent } from '../../commons/notificacion/notificacion.component';
import { NotificacionService } from '../../commons/notificacion/notificacion.service';
import { ConfirmacionComponent } from '../../commons/confirmacion/confirmacion.component';

interface Evaluation {
  id: number;
  phase: string;
  location: string;
  date: string;
  time: string;
}

@Component({
  selector: 'app-programar-solicitud',
  imports: [CommonModule, FormsModule, NotificacionComponent, ConfirmacionComponent],
  templateUrl: './programar-solicitud.component.html',
  styleUrl: './programar-solicitud.component.css'
})
export class ProgramarSolicitudComponent {

  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  private toastService = inject(NotificacionService);

  public sedes = ['Central', 'La Virgen'];


  public sections = [
    { id: 'one', title: '1099293-XEXX010101HNEXXXA4-2020', content: 
      [
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Psicotécnica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Psicológica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Socioeconómica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Toxicológica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        },
        {
          objetoEvaliacion: 'ACREDITACIÓN',
          motivoEvaliacion: 'PERMANENCIA',
          faseEvaliacion: 'Médica',
          fechaFaseEvaliacion: '01/01/2020',
          resultadoPrueba: 'RESULTADO X',
          sedeEvaluacion: 'SEDE X'
        }
      ]
     },
    { id: 'two', title: '1823439-XEXX010101HNEXXXA4-2023', content:       [
      {
        objetoEvaliacion: 'ACREDITACIÓN',
        motivoEvaliacion: 'PERMANENCIA',
        faseEvaliacion: 'Psicotécnica',
        fechaFaseEvaliacion: '01/01/2020',
        resultadoPrueba: 'RESULTADO X',
        sedeEvaluacion: 'SEDE X'
      },
      {
        objetoEvaliacion: 'ACREDITACIÓN',
        motivoEvaliacion: 'PERMANENCIA',
        faseEvaliacion: 'Psicológica',
        fechaFaseEvaliacion: '01/01/2020',
        resultadoPrueba: 'RESULTADO X',
        sedeEvaluacion: 'SEDE X'
      },
      {
        objetoEvaliacion: 'ACREDITACIÓN',
        motivoEvaliacion: 'PERMANENCIA',
        faseEvaliacion: 'Socioeconómica',
        fechaFaseEvaliacion: '01/01/2020',
        resultadoPrueba: 'RESULTADO X',
        sedeEvaluacion: 'SEDE X'
      },
      {
        objetoEvaliacion: 'ACREDITACIÓN',
        motivoEvaliacion: 'PERMANENCIA',
        faseEvaliacion: 'Toxicológica',
        fechaFaseEvaliacion: '01/01/2020',
        resultadoPrueba: 'RESULTADO X',
        sedeEvaluacion: 'SEDE X'
      },
      {
        objetoEvaliacion: 'ACREDITACIÓN',
        motivoEvaliacion: 'PERMANENCIA',
        faseEvaliacion: 'Médica',
        fechaFaseEvaliacion: '01/01/2020',
        resultadoPrueba: 'RESULTADO X',
        sedeEvaluacion: 'SEDE X'
      }
    ]
  },

  ];

  activeSection: string | null = null; // Ninguna sección abierta al inicio

  public toggleSection(sectionId: string) {
    this.activeSection = this.activeSection === sectionId ? null : sectionId;
  }

  constructor(private location: Location) { }

  evaluations: Evaluation[] = [
    { id: 1, phase: 'Psicotécnica', location: '', date: '', time: '' },
    { id: 2, phase: 'Psicológica', location: '', date: '', time: '' },
    { id: 3, phase: 'Socioeconómica', location: '', date: '', time: '' },
    { id: 4, phase: 'Toxicológica', location: '', date: '', time: '' },
    { id: 5, phase: 'Médica', location: '', date: '', time: '' }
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
