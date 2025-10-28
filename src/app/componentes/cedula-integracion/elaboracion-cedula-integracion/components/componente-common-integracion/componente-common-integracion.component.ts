import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DetalleSegmentoIntegracionView,  SegmentoDetalleIntegracionEnum, segmentoAceptaArchivo, } from '../../../models/common-integracion.model';
import { IntegracionDetalleService } from '../../../service/integracion.detalle.service';

@Component({
  selector: 'app-componente-common-integracion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './componente-common-integracion.component.html',
  styleUrls: ['./componente-common-integracion.component.css'],
})
export class ComponenteCommonIntegracionComponent implements OnInit {
  
  private fb = inject(FormBuilder);
  private integracionDetalleService = inject(IntegracionDetalleService);

  @Input({ required: true }) idIntegracionDetalle!: number;
  @Input({ required: true }) segmento!: SegmentoDetalleIntegracionEnum;

  readonly MAX = 8000;

  form = this.fb.group({
    texto: ['', [Validators.required, Validators.maxLength(this.MAX)]],
  });

  private archivo: File | null = null;
  loading = signal(false);
  successMsg = signal<string | null>(null);
  errorMsg = signal<string | null>(null);

  archivoNombre = signal<string | null>(null);
  vista = signal<DetalleSegmentoIntegracionView | null>(null);

  aceptaArchivo = () => {
    // Preferimos la info del backend si ya cargó la vista
    const v = this.vista();
    if (v) return v.aceptaArchivo;
    return segmentoAceptaArchivo(this.segmento);
  };

  ngOnInit() {
    this.cargarVista();
  }

  public doDescargarDocumento() {
    console.info('Descargando documento...', this.vista()?.documentoId);
  }

  private cargarVista() {
    this.loading.set(true);
    this.integracionDetalleService.getSegmento(this.idIntegracionDetalle, this.segmento).
    subscribe({
      next: (view) => {
        this.vista.set(view);
        if (view?.texto) {
          this.form.patchValue({ texto: view.texto });
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        const msg = err?.error?.message || 'No fue posible cargar la información del segmento.';
        this.errorMsg.set(`${msg} (HTTP ${err.status || '??'})`);
      }
    });
  }

  public onFileChange(evt: Event) {
    const input = evt.target as HTMLInputElement;
    const file = input.files && input.files.length ? input.files[0] : null;
    this.archivo = file;
    this.archivoNombre.set(file ? file.name : null);
  }

  public onReset() {
    this.form.reset();
    this.archivo = null;
    this.archivoNombre.set(null);
    this.successMsg.set(null);
    this.errorMsg.set(null);
    // restaurar texto desde la vista
    const v = this.vista();
    if (v?.texto) this.form.patchValue({ texto: v.texto });
  }

  public onSubmit() {
    this.successMsg.set(null);
    this.errorMsg.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);

    const payload = {
      detalleIntegracion: this.form.value.texto ?? '',
      documento: this.aceptaArchivo() ? this.archivo : null
    };

    this.integracionDetalleService.doActualizarSegmento(this.idIntegracionDetalle, this.segmento, payload)
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.successMsg.set('Segmento actualizado correctamente.');
          // refrescar vista para ver metadatos del nuevo documento
          this.cargarVista();
          // limpiar selección local de archivo
          this.archivo = null;
          this.archivoNombre.set(null);
        },
        error: (err) => {
          this.loading.set(false);
          const msg = err?.error?.message || 'No fue posible actualizar el segmento.';
          this.errorMsg.set(`${msg} (HTTP ${err.status || '??'})`);
        }
      });
  }
}
