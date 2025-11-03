import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-funcione-servidor-publico',
  imports: [CommonModule],
  templateUrl: './funcione-servidor-publico.component.html',
  styleUrls: ['./funcione-servidor-publico.component.css']
})
export class FuncioneServidorPublicoComponent {

  @Input() 
  textoFunciones = '';
  
  @ViewChild('modalFunciones') modalElement!: ElementRef;
  private modalInstance: any;

  abrir(): void {
    if (!this.modalInstance) {
      this.modalInstance = new Modal(this.modalElement.nativeElement, {
        backdrop: 'static'
      });
    }
    this.modalInstance.show();
  }

  cerrar(): void {
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
  }

}
