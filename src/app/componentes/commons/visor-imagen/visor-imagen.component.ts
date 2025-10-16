import { Component, inject, Input, OnChanges, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { GestorDocumentoService } from '../service/gestor-documento.service';
import { NotificacionService } from '../notificacion/notificacion.service';
import { HttpResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-visor-imagen',
  imports: [CommonModule],
  templateUrl: './visor-imagen.component.html',
  styleUrl: './visor-imagen.component.css'
})
export class VisorImagenComponent implements OnDestroy, OnChanges {

  public fotoUrl: string | null = null;          // <img [src]="fotoUrl">
  public filename: string | null = null;         // opcional: mostrar nombre
  public loading = false;

  private destroy$ = new Subject<void>();

  @Input({required: true}) idDocumento: number | null = null;

  public gestorDocumentoService = inject(GestorDocumentoService);
  public toastService = inject(NotificacionService);

  constructor() { }

  ngOnChanges(): void {
    if (this.idDocumento) {
      this.cargarFotoExistente(this.idDocumento);
    } else {
      this.revokeFotoUrl();
      this.filename = null;
    }
  }

  private cargarFotoExistente(idDocumento: number): void {
    if (!idDocumento) {
      this.toastService.show('No hay archivo para visualizar', 'warning');
      return;
    }

    this.loading = true;

    this.gestorDocumentoService.doDescargarDocumento(idDocumento)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: HttpResponse<Blob>) => {
          // Limpia la URL previa (si hubiera)
          this.revokeFotoUrl();

          // Nombre de archivo (si viene en content-disposition)
          this.filename = this.gestorDocumentoService
            .getFileNameFromDisposition(response.headers.get('content-disposition'));

          // Determina MIME type: header content-type o dedúcelo del nombre
          const headerType = response.headers.get('content-type') || '';
          const inferredType = this.inferMimeFromFilename(this.filename) || headerType || 'application/octet-stream';

          // Validación simple: si no es imagen, evita intentar renderizar en <img>
          if (!inferredType.startsWith('image/')) {
            this.loading = false;
            this.toastService.show('El documento no es una imagen', 'warning');
            return;
          }

          // Crea el Blob con el mime correcto (si header venía genérico)
          const blob = new Blob([response.body!], { type: inferredType });
          this.fotoUrl = URL.createObjectURL(blob);

          this.loading = false;
        },
        error: () => {
          this.loading = false;
          console.error('No se pudo cargar el documento');
          this.toastService.show('No se pudo cargar el documento', 'error');
        }
      });
  }

/** Libera la URL creada para evitar leaks */
  private revokeFotoUrl(): void {
    if (this.fotoUrl) {
      URL.revokeObjectURL(this.fotoUrl);
      this.fotoUrl = null;
    }
  }

  /** Deducción básica del mime a partir de la extensión del nombre */
  private inferMimeFromFilename(name: string | null): string | null {
    if (!name) return null;
    const ext = name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'jpg':
      case 'jpeg': return 'image/jpeg';
      case 'png':  return 'image/png';
      case 'gif':  return 'image/gif';
      case 'webp': return 'image/webp';
      case 'bmp':  return 'image/bmp';
      case 'svg':  return 'image/svg+xml';
      default:     return null;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.revokeFotoUrl(); // muy importante: liberar la URL creada
  }

}
