import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComboModel } from '../../../commons/models/combo.model';
import { NotificacionService } from '../../../commons/notificacion/notificacion.service';
import { CedulaIntegracionService } from '../../service/cedula-integracion.service';
import { TipoFaseTurnadoEnum } from '../../../commons/enums/tipo-fase-turnado.enum';

@Component({
  selector: 'modal-asigna-turnador-integrador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-asigna-turnador-integrador.component.html',
  styleUrls: ['./modal-asigna-turnador-integrador.component.css']
})
export class ModalAsignaTurnadorIntegradorComponent {

  public evaluadores: ComboModel[] = [];

  public evaluadorSelected: ComboModel | null = null;

  public evaluacion: string | null = '';

  @Output()
  public cerrar = new EventEmitter<void>();

  @Output()
  public enviarDatos = new EventEmitter<ComboModel>();

  toastService: NotificacionService = inject(NotificacionService);
  cedulaIntegracionService: CedulaIntegracionService = inject(CedulaIntegracionService);

  public constructor() { }

  @Input( { alias: 'tipoFaseTurnado', required: true })
  set setTipoFaseTurnado(tipoFaseTurnado: TipoFaseTurnadoEnum | null) {
    this.evaluacion = tipoFaseTurnado;
    if (this.evaluacion) {
      const tipoTurnado = tipoFaseTurnado as TipoFaseTurnadoEnum;
      this.cedulaIntegracionService.getTurnadorDefaultByTipo(tipoTurnado)
      .subscribe({
        next: (value) => {
          if (value.body) {
            this.evaluadores = value.body.map(e => {
              return {
                value: e.id,
                label: `${e.nombreCompleto} - [${e.curp}]`,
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
  }

  public enviarFormulario() {
    this.enviarDatos.emit(this.evaluadorSelected as ComboModel);
    this.cerrar.emit();
  }


}
