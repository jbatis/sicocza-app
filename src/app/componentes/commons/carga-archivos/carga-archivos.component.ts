import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { NotificacionService } from '../notificacion/notificacion.service';

@Component({
  selector: 'app-carga-archivos',
  imports: [
        CommonModule
  ],
  templateUrl: './carga-archivos.component.html',
  styleUrl: './carga-archivos.component.css'
})
export class CargaArchivosComponent implements OnChanges {

  @Input( { required: true, alias: 'idArchivo' }) 
  public idArchivo: number | null = null;

  @Input( { required: true, alias: 'tiposPermitidos' }) 
  public tiposPermitidos: string[] = ['image/jpeg'];

  @Input( { required: false, alias: 'showBtonDelete' })
  public showBtonDelete: boolean = false;

  @Output() 
  public archivoCargadoEvent = new EventEmitter<File>();

  @Output() 
  public descargarArchivo = new EventEmitter<number>();

  @Output() 
  public eliminarArchivoEvent = new EventEmitter<number>();

  public archivoCargado = false;
  public nombreArchivo = '';

  public constructor(public toastService: NotificacionService) { }

  ngOnChanges(): void {
    if (this.idArchivo) {
      this.archivoCargado = true;
      this.nombreArchivo = 'Archivo cargado ' + this.idArchivo;
    } else {
      this.archivoCargado = false;
      this.nombreArchivo = '';
    }
  }

  public onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file && this.tiposPermitidos.includes(file.type)) {
      this.archivoCargado = true;
      this.nombreArchivo = file.name;
      this.archivoCargadoEvent.emit(file);
    } else {
      this.archivoCargado = false;
      this.nombreArchivo = '';
      this.toastService.show('Tipo de archivo no permitido.', 'error');
    }
  }

  public onDescargar(): void {
    this.descargarArchivo.emit(this.idArchivo !== null ? this.idArchivo : undefined);
  }

  public onEliminar(): void {
    this.eliminarArchivoEvent.emit(this.idArchivo !== null ? this.idArchivo : undefined);
  }

}
