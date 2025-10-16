import { Component, Input, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonIntegracionService } from '../../../service/common-integracion.service';
import { CLASIFICADOR_LABEL, MAX_TEXTO,  TipoClasificador, permiteImagen, } from '../../../models/common-integracion.model';

@Component({
  selector: 'app-componente-common-integracion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './componente-common-integracion.component.html',
  styleUrls: ['./componente-common-integracion.component.css'],
})
export class ComponenteCommonIntegracionComponent implements OnInit {
  
  private fb = inject(FormBuilder);
  private svc = inject(CommonIntegracionService);

  /** Clasificador en curso (obligatorio) */
  @Input({ required: true }) tipoComponenteCommon!: TipoClasificador;
  /** CURP del evaluado (obligatorio para persistir) */
  @Input({ required: true }) curp!: string;

  readonly MAX = MAX_TEXTO;
  readonly label = computed(
    () => CLASIFICADOR_LABEL[this.tipoComponenteCommon]
  );
  readonly showImage = computed(() => permiteImagen(this.tipoComponenteCommon));

  cargando = signal(true);
  guardando = signal(false);
  tieneImagen = signal(false);
  imgNombre = signal<string | null>(null);
  imgError = signal<string | null>(null);

  form = this.fb.group({
    texto: ['', [Validators.required, Validators.maxLength(this.MAX)]],
  });

  ngOnInit(): void {
    this.cargar();
  }

private cargar(): void {
  this.cargando.set(true);
  this.svc.get(this.curp, this.tipoComponenteCommon).subscribe((dto) => {
    if (dto) this.form.patchValue({ texto: dto.texto || '' });
    this.cargando.set(false);
  });
  this.svc.hasImage(this.curp, this.tipoComponenteCommon).subscribe((has) => this.tieneImagen.set(has));
  // En mock el nombre se actualiza al subir; en backend real puedes pedir metadata si la expones
}

  remaining(): number {
    const v = this.form.value.texto ?? '';
    return this.MAX - v.length;
  }

  onFileSelected(ev: Event) {
    this.imgError.set(null);
    const input = ev.target as HTMLInputElement;
    const file = (input.files && input.files[0]) || null;
    if (!file) return;

    // Tipos permitidos: JPG/PNG
    const isJpg = file.type === 'image/jpeg' || /\.jpe?g$/i.test(file.name);
    const isPng = file.type === 'image/png'  || /\.png$/i.test(file.name);
    if (!isJpg && !isPng) {
      this.imgError.set('Solo se permiten imágenes JPG o PNG.');
      input.value = '';
      return;
    }

    // Tamaño máximo: 500 KB
    const maxBytes = 500 * 1024;
    if (file.size > maxBytes) {
      this.imgError.set('La imagen excede 500 KB.');
      input.value = '';
      return;
    }

    // Subir (reemplaza si ya existe)
    /* this.guardando.set(true);
    this.svc.uploadImage(this.curp, this.tipoComponenteCommon, file).subscribe({
      next: () => {
        this.tieneImagen.set(true);
        this.imgNombre.set(file.name);
        // Opcional: toast/alert
        // alert('Imagen subida correctamente');
      },
      error: () => this.imgError.set('No se pudo cargar la imagen.'),
      complete: () => {
        this.guardando.set(false);
        input.value = ''; // permite volver a seleccionar el mismo archivo si se desea
      },
    }); */
  }

  descargarImagen() {
    this.svc
      .downloadImage(this.curp, this.tipoComponenteCommon)
      .subscribe((blob) => {
        if (!blob || !blob.size) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = (
          this.imgNombre() ?? `${this.tipoComponenteCommon}.jpg`
        ).toLowerCase();
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
  }

  eliminarImagen() {
    if (!this.tieneImagen()) return;
    this.guardando.set(true);
    this.svc.deleteImage(this.curp, this.tipoComponenteCommon).subscribe({
      next: () => {
        this.tieneImagen.set(false);
        this.imgNombre.set(null);
        // alert('Imagen eliminada');
      },
      error: () => {
        this.imgError.set('No se pudo eliminar la imagen.');
      },
      complete: () => this.guardando.set(false),
    });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.guardando.set(true);
    this.svc
      .save({
        curp: this.curp,
        tipo: this.tipoComponenteCommon,
        texto: this.form.value.texto!,
      })
      .subscribe({
        next: () => alert('Información guardada correctamente'),
        error: () => alert('No se pudo guardar la información'),
        complete: () => this.guardando.set(false),
      });
  }

  get textoInvalid(): boolean {
    const c = this.form.get('texto');
    return !!c && c.invalid && (c.dirty || c.touched);
  }
}
