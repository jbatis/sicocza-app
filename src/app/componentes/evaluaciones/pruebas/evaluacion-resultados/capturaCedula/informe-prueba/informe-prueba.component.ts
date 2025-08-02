import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-informe-prueba',
  imports: [CommonModule, FormsModule],
  templateUrl: './informe-prueba.component.html',
  styleUrl: './informe-prueba.component.css'
})
export class InformePruebaComponent {
  
  // Propiedades para los textareas
  public textoInforme: string = '';
  public textoConclusiones: string = '';

  // Límites de caracteres
  private readonly LIMITE_INFORME = 8000;
  private readonly LIMITE_CONCLUSIONES = 1500;

  // Contadores de caracteres restantes
  public caracteresRestantesInforme: number = this.LIMITE_INFORME;
  public caracteresRestantesConclusiones: number = this.LIMITE_CONCLUSIONES;

  /**
   * Actualiza el contador de caracteres para el informe
   */
  public actualizarContadorInforme(event: any): void {
    const texto = event.target.value;
    this.caracteresRestantesInforme = this.LIMITE_INFORME - texto.length;
  }

  /**
   * Actualiza el contador de caracteres para las conclusiones
   */
  public actualizarContadorConclusiones(event: any): void {
    const texto = event.target.value;
    this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES - texto.length;
  }

  /**
   * Retorna la clase CSS para el contador según los caracteres restantes
   */
  public getClaseContador(caracteresRestantes: number): string {
    if (caracteresRestantes < 100) {
      return 'text-danger fw-bold';
    } else if (caracteresRestantes < 300) {
      return 'text-warning fw-bold';
    }
    return 'text-success';
  }

  /**
   * Valida si el formulario está completo
   */
  public formularioValido(): boolean {
    return this.textoInforme.trim().length > 0 && 
           this.textoConclusiones.trim().length > 0;
  }

  /**
   * Limpia ambos campos de texto
   */
  public limpiarCampos(): void {
    this.textoInforme = '';
    this.textoConclusiones = '';
    this.caracteresRestantesInforme = this.LIMITE_INFORME;
    this.caracteresRestantesConclusiones = this.LIMITE_CONCLUSIONES;
  }

  /**
   * Guarda el informe y conclusiones
   */
  public guardarInforme(): void {
    if (this.formularioValido()) {
      console.log('Guardando informe...', {
        informe: this.textoInforme,
        conclusiones: this.textoConclusiones,
        caracteresInforme: this.textoInforme.length,
        caracteresConclusiones: this.textoConclusiones.length
      });
      
      // Aquí implementar la lógica de guardado
      alert('Informe guardado exitosamente');
    } else {
      alert('Por favor complete todos los campos obligatorios');
    }
  }
}
