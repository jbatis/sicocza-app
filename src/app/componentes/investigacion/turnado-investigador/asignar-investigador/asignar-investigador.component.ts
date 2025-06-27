import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ComboModel } from '../../../commons/models/combo.model';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TurnadoIvestigadorService } from '../../service/turnado-ivestigador.service';

@Component({
  selector: 'modal-asignar-investigador',
  imports: [CommonModule, FormsModule],
  templateUrl: './asignar-investigador.component.html',
  styleUrl: './asignar-investigador.component.css'
})
export class AsignarInvestigadorComponent implements OnInit {

  public investigadores: ComboModel[] = [];

  public investigadorSelected: ComboModel | null = null;

  public investigador: string | null = '';

  @Output()
  public cerrar = new EventEmitter<void>();

  @Output()
  public enviarDatos = new EventEmitter<ComboModel>();

  public constructor(
    private turnadoIvestigadorService: TurnadoIvestigadorService,
    private toastService: NotificacionService) {
  }

  public ngOnInit(): void {
      this.turnadoIvestigadorService.getInvestigadoresToServidoresPublicos()
      .subscribe({
        next: (value) => {
          if (value.body) {
            this.investigadores = value.body.map(e => {
              return {
                value: e.idInvestigadorAntecedentes,
                label: `${e.nombreInvestigador} - [${e.curp}]`,
              } as ComboModel;
            });
          } else {
            this.toastService.show("No se encontraron evaluadores para la prueba seleccionada", 'warning');
          }
        },
        error: (e: any) => {
          console.error(e);
        }
      });
  }

  public enviarFormulario() {
    this.enviarDatos.emit(this.investigadorSelected as ComboModel);
    this.cerrar.emit();
  }

}
