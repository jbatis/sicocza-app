import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { take } from 'rxjs';
import { IntegracionDetalleService } from '../../cedula-integracion/service/integracion.detalle.service';
import { DatosEvaluadoDTO } from '../../cedula-integracion/models/integracion-detalle.model';
import { ServidorPublicoEvaluado } from './models/datos-evaluado.model';
import { VisorImagenComponent } from '../visor-imagen/visor-imagen.component';
import { FuncioneServidorPublicoComponent } from '../funcione-servidor-publico/funcione-servidor-publico.component';

@Component({
  selector: 'app-datos-evaluado',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    VisorImagenComponent,
    FuncioneServidorPublicoComponent
  ],
  templateUrl: './datos-evaluado.component.html',
  styleUrls: ['./datos-evaluado.component.css']
})
export class DatosEvaluadoComponent implements OnInit {
  
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private integracionDetalleService = inject(IntegracionDetalleService);

  // Definción para el modal de funciones del servidor público
  public funcionesServidorPublico!: string;
  
  @ViewChild('modalFunciones') 
  public modalComponent!: FuncioneServidorPublicoComponent;

  @Input()
  public idIntegracionCedula?: number | null;

  public idDocumentoFoto: number | null = null; // Si tienes el ID del documento de la foto, asígnalo aquí.

  datos: ServidorPublicoEvaluado = this.createEmptyDatos();
  placeholder = 'https://via.placeholder.com/400x400.png?text=Sin+Foto';

  // Form en solo lectura. Puedes usar disabled o form-control-plaintext (en el HTML).
  form = this.fb.group({
    objetoEvaluacion: [{ value: '', disabled: true }],
    motivoEvaluacion: [{ value: '', disabled: true }],
    rfc: [{ value: '', disabled: true }],
    curp: [{ value: '', disabled: true }],
    primerApellido: [{ value: '', disabled: true }],
    segundoApellido: [{ value: '', disabled: true }],
    nombres: [{ value: '', disabled: true }],
    edad: [{ value: '', disabled: true }],
    estadoCivil: [{ value: '', disabled: true }],
    escolaridad: [{ value: '', disabled: true }],
    fechaIngresoInstitucion: [{ value: '', disabled: true }],
    institucion: [{ value: '', disabled: true }],
    unidadAdministrativa: [{ value: '', disabled: true }],
    unidadResponsable: [{ value: '', disabled: true }],
    puesto: [{ value: '', disabled: true }],
    nivelTabulador: [{ value: '', disabled: true }],
    fechaMaximaEvaluacion: [{ value: '', disabled: true }],
    fechaMaximaCierre: [{ value: '', disabled: true }],
    integrador: [{ value: '', disabled: true }]
  });

  ngOnInit(): void {
    this.form.patchValue(this.datos);
    const idDetalle = this.resolveIdIntegracionCedula();
    if (!idDetalle) {
      this.applyFallback();
      return;
    }
    this.loadDatosEvaluado(idDetalle);
  }

  abrirModal(): void {
    this.modalComponent.abrir();
  }

  get fotoUrl(): string {
    return this.datos?.fotoUrl || this.placeholder;
  }

  private resolveIdIntegracionCedula(): number | null {
    if (this.idIntegracionCedula !== null && this.idIntegracionCedula !== undefined) {
      return this.idIntegracionCedula;
    }
    const queryId = this.route.snapshot.queryParamMap.get('idIntegracionDetalle');
    const paramId = this.route.snapshot.paramMap.get('idIntegracionDetalle');
    const raw = queryId ?? paramId;
    if (!raw) return null;
    const num = Number(raw);
    return Number.isFinite(num) ? num : null;
  }

  private loadDatosEvaluado(idDetalle: number): void {
    this.funcionesServidorPublico = '';
    this.integracionDetalleService.getDatosEvaluado(idDetalle)
      .pipe(take(1))
      .subscribe({
        next: (dto) => {
          if (dto) {
            this.applyData(this.mapToServidorPublicoEvaluado(dto));
          } else {
            this.applyFallback();
          }
        },
        error: () => this.applyFallback()
      });
  }

  private mapToServidorPublicoEvaluado(dto: DatosEvaluadoDTO): ServidorPublicoEvaluado {
    this.idDocumentoFoto = dto.idDocumento || null;
    this.funcionesServidorPublico = dto.funcionesServidorPublico ?? '';
    return {
      fotoUrl: dto.rutaArchivo ?? this.placeholder,
      objetoEvaluacion: dto.dsObjetivoEvaluacion ?? '',
      motivoEvaluacion: dto.dsMotivoEvaluacion ?? '',
      rfc: dto.rfc ?? '',
      curp: dto.curp ?? '',
      primerApellido: dto.apellidoPaterno ?? '',
      segundoApellido: dto.apellidoMaterno ?? '',
      nombres: dto.nombre ?? '',
      edad: dto.edad !== null && dto.edad !== undefined ? String(dto.edad) : '',
      estadoCivil: dto.dsEstadoCivil ?? '',
      escolaridad: dto.dsEscolaridad ?? '',
      fechaIngresoInstitucion: this.formatDate(dto.fechaIngresoInstitucion),
      institucion: dto.institucionSolicitante ?? '',
      unidadAdministrativa: dto.unidadAdministrativa ?? '',
      unidadResponsable: dto.unidadResponsable ?? '',
      puesto: dto.puesto ?? '',
      nivelTabulador: dto.nivel ?? '',
      fechaMaximaEvaluacion: this.formatDate(dto.fechaMaximaEvaluacion),
      fechaMaximaCierre: this.formatDate(dto.fechaMaximaCierre),
      integrador: dto.integrador ?? ''
    };
  }

  private formatDate(isoLike: string | null): string {
    if (!isoLike) {
      return '';
    }
    const [datePart] = isoLike.split('T');
    if (!datePart) {
      return '';
    }
    const [year, month, day] = datePart.split('-');
    if (!year || !month || !day) {
      return '';
    }
    return `${day}/${month}/${year}`;
  }

  private applyData(data: ServidorPublicoEvaluado): void {
    this.datos = data;
    this.form.patchValue(this.datos);
  }

  private createEmptyDatos(): ServidorPublicoEvaluado {
    return {
      fotoUrl: '',
      objetoEvaluacion: '',
      motivoEvaluacion: '',
      rfc: '',
      curp: '',
      primerApellido: '',
      segundoApellido: '',
      nombres: '',
      edad: '',
      estadoCivil: '',
      escolaridad: '',
      fechaIngresoInstitucion: '',
      institucion: '',
      unidadAdministrativa: '',
      unidadResponsable: '',
      puesto: '',
      nivelTabulador: '',
      fechaMaximaEvaluacion: '',
      fechaMaximaCierre: '',
      integrador: ''
    };
  }

  private applyFallback(): void {
    this.applyData(this.createEmptyDatos());
  }

}
