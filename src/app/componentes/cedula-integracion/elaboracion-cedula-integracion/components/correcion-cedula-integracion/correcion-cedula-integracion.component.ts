import { Component, Input, OnChanges, OnInit, SimpleChanges, ViewChild, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CorreccionCedulaCreateDto, CorreccionCedulaItemDto } from '../../../models/correccion-cedula-integracion';
import { CorreccionCedulaService } from '../../../service/correccion-cedula-integracion.service';
import { ConfirmacionComponent } from '../../../../commons/confirmacion/confirmacion.component';

@Component({
  selector: 'app-correcion-cedula-integracion',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ConfirmacionComponent
],
  templateUrl: './correcion-cedula-integracion.component.html',
  styleUrls: ['./correcion-cedula-integracion.component.css']
})
export class CorrecionCedulaIntegracionComponent implements OnInit, OnChanges {
  
  @ViewChild('confirmDialog') 
  public confirmDialog!: ConfirmacionComponent;

  // ID de la cédula de integración asociada
  @Input({ required: true }) idIntegracionCedula!: number | null;

  private readonly fb = inject(FormBuilder);
  private readonly correccionCedulaService = inject(CorreccionCedulaService);

  form!: FormGroup;
  loading = signal(false);
  items = signal<CorreccionCedulaItemDto[]>([]);
  errorMsg = signal<string | null>(null);

  maxLen = 2000;

  // Inicialización del componente
  ngOnInit(): void {
    this.buildForm();
  }

  // Detectar cambios en los inputs
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['idIntegracionCedula'] && this.idIntegracionCedula) {
      this.loadItems();
    }
  }

  // Construir formulario reactivo
  private buildForm(): void {
    this.form = this.fb.group({
      detalleCorreccion: [
        '',
        [Validators.required, Validators.maxLength(this.maxLen)],
      ],
    });
  }

  // Cargar correcciones
  public loadItems(): void {
    if (!this.idIntegracionCedula) return;
    this.loading.set(true);
    this.errorMsg.set(null);
    this.correccionCedulaService.list(this.idIntegracionCedula).subscribe({
      next: (res) => {
        this.items.set(res ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar correcciones', err);
        this.errorMsg.set('No fue posible cargar las correcciones.');
        this.loading.set(false);
      },
    });
  }

  // Guardar corrección
  public async submit() {
    const confirmed = await this.confirmDialog.confirm('¿Estás seguro que desea guardar la corrección?');
    if (!confirmed) return; // El usuario canceló la acción

    if (this.form.invalid || !this.idIntegracionCedula) return; // Validación del formulario

    const payload: CorreccionCedulaCreateDto = {
      idIntegracionCedula: this.idIntegracionCedula,
      detalleCorreccion: this.form.value.detalleCorreccion.trim()
    };

    this.loading.set(true);
    this.errorMsg.set(null);

    this.correccionCedulaService.create(payload).subscribe({
      next: (created) => {
        // Optimista: agregamos al listado local
        this.items.update((curr) => [...curr, created]);
        this.form.reset();
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al guardar corrección', err);
        this.errorMsg.set('No fue posible guardar la corrección.');
        this.loading.set(false);
      },
    });
  }

  public trackById(index: number, item: any): any {
    return item.curpUsuarioRegistra || index;
  }

}
