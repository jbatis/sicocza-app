import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

const MAX_LEN = 2000;

// Validador: evita cadenas con solo espacios.
function nonWhitespaceValidator(
  ctrl: AbstractControl
): ValidationErrors | null {
  const v = (ctrl.value ?? '').toString();
  return v.trim().length > 0 ? null : { whitespace: true };
}

@Component({
  selector: 'app-confirma-reapertura-cedula',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './confirma-reapertura-cedula.component.html',
  styleUrls: ['./confirma-reapertura-cedula.component.css'],
})
export class ConfirmaReaperturaCedulaComponent implements OnChanges {
  
  @Input() 
  public open = false; // controlar visibilidad desde el padre
  
  @Output() 
  public cancel = new EventEmitter<void>();
  
  @Output() 
  public confirm = new EventEmitter<string>(); // emite el motivo válido

  public readonly maxLen = MAX_LEN;
  private fb = inject(FormBuilder);

  form = this.fb.group({
    motivo: this.fb.control<string>('', {
      validators: [
        Validators.required,
        Validators.maxLength(this.maxLen),
        nonWhitespaceValidator,
      ],
      nonNullable: true,
    }),
  });

  ngOnChanges(changes: SimpleChanges): void {
    // cuando se abra el modal, opcional: enfocar el textarea
    if (changes['open']?.currentValue === true) {
      // pequeño defer para esperar el render
      setTimeout(() => {
        const el = document.getElementById('motivoTextarea');
        el?.focus();
      }, 0);
    }
  }

  get f() {
    return this.form.controls;
  }

  get remainingChars(): number {
    const len = (this.f.motivo.value ?? '').length;
    return Math.max(0, this.maxLen - len);
  }

  isInvalid(ctrlName: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[ctrlName];
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  onCancel(): void {
    this.form.reset({ motivo: '' });
    this.cancel.emit();
    this.closeModal();
  }

  onConfirm(): void {
    if (this.form.valid) {
      const motivo = this.f.motivo.value.trim();
      this.confirm.emit(motivo);
      this.form.reset({ motivo: '' });
      this.closeModal();
    } else {
      this.form.markAllAsTouched();
    }
  }

  // Helpers por si prefieres controlar desde @ViewChild
  openModal(): void {
    this.open = true;
  }
  closeModal(): void {
    this.open = false;
  }
}
