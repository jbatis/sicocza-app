import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-confirmacion',
  imports: [CommonModule],
  templateUrl: './confirmacion.component.html',
  styleUrl: './confirmacion.component.css'
})
export class ConfirmacionComponent implements AfterViewInit {

  @ViewChild('confirmModal', { static: true }) 
  public modalElement!: ElementRef;

  private modal!: any;

  message: string = '¿Estás seguro de continuar?';
  
  private resolvePromise!: (value: boolean) => void;

  constructor() {}

  ngAfterViewInit() {
    this.modal = new Modal(this.modalElement.nativeElement);
  }

  confirm(message: string = '¿Estás seguro?'): Promise<boolean> {
    this.message = message;
    this.modal.show();
    return new Promise<boolean>((resolve) => {
      this.resolvePromise = resolve;
    });
  }

  onConfirm() {
    this.resolvePromise(true);
    this.modal.hide();
  }

  onCancel() {
    this.resolvePromise(false);
    this.modal.hide();
  }

}
