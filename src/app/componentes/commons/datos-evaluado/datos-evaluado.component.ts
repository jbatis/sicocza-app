import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ServidorPublicoEvaluado } from './models/datos-evaluado.model';
import { SERVIDOR_PUBLICO_MOCK } from './services/datos-evaluado.service';

@Component({
  selector: 'app-datos-evaluado',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './datos-evaluado.component.html',
  styleUrls: ['./datos-evaluado.component.css']
})
export class DatosEvaluadoComponent implements OnInit {
  
  private fb = inject(FormBuilder);

  datos!: ServidorPublicoEvaluado;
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
    this.datos = { ...SERVIDOR_PUBLICO_MOCK };
    this.form.patchValue(this.datos);
  }

  get fotoUrl(): string {
    return this.datos?.fotoUrl || this.placeholder;
  }

}
