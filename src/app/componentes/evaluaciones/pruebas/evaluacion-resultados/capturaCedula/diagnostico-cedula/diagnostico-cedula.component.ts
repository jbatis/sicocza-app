import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComboModel } from '../../../../../commons/models/combo.model';

// Interface para Criterios
interface CriterioItem {
  criterioGeneral: number | '';
  criterioEspecifico: number | '';
  minutoHallazgo: string;
}

// Interface para Recomendaciones
interface RecomendacionItem {
  recomendacion: number | '';
}

@Component({
  selector: 'app-diagnostico-cedula',
  imports: [CommonModule, FormsModule],
  templateUrl: './diagnostico-cedula.component.html',
  styleUrl: './diagnostico-cedula.component.css'
})
export class DiagnosticoCedulaComponent implements OnInit {

  // Listas dinámicas
  public listaCriterios: CriterioItem[] = [];
  public listaRecomendaciones: RecomendacionItem[] = [];

  // Riesgo seleccionado
  public riesgoSeleccionado: number | '' = '';

  // Opciones para los selects
  public criteriosGenerales: ComboModel[] = [
    { value: 1, label: 'Criterio General - Aptitud Psicológica' },
    { value: 2, label: 'Criterio General - Estabilidad Emocional' },
    { value: 3, label: 'Criterio General - Competencias Técnicas' }
  ];

  public criteriosEspecificos: ComboModel[] = [
    { value: 1, label: 'Criterio Específico - Manejo de Estrés' },
    { value: 2, label: 'Criterio Específico - Trabajo en Equipo' },
    { value: 3, label: 'Criterio Específico - Liderazgo' }
  ];

  public recomendaciones: ComboModel[] = [
    { value: 1, label: 'Recomendación - Apto para el puesto' },
    { value: 2, label: 'Recomendación - Apto con observaciones' },
    { value: 3, label: 'Recomendación - No apto para el puesto' }
  ];

  public opcionesRiesgo: ComboModel[] = [
    { value: 1, label: 'Bajo' },
    { value: 2, label: 'Medio' },
    { value: 3, label: 'Alto' }
  ];

  ngOnInit(): void {
    // Inicializar con un elemento por defecto en cada lista
    this.agregarCriterio();
    this.agregarRecomendacion();
  }

  /**
   * Agrega un nuevo criterio a la lista
   */
  public agregarCriterio(): void {
    this.listaCriterios.push({
      criterioGeneral: '',
      criterioEspecifico: '',
      minutoHallazgo: ''
    });
  }

  /**
   * Elimina un criterio de la lista
   */
  public eliminarCriterio(index: number): void {
    if (this.listaCriterios.length > 1) {
      this.listaCriterios.splice(index, 1);
    } else {
      alert('Debe mantener al menos un criterio en la lista');
    }
  }

  /**
   * Agrega una nueva recomendación a la lista
   */
  public agregarRecomendacion(): void {
    this.listaRecomendaciones.push({
      recomendacion: ''
    });
  }

  /**
   * Elimina una recomendación de la lista
   */
  public eliminarRecomendacion(index: number): void {
    if (this.listaRecomendaciones.length > 1) {
      this.listaRecomendaciones.splice(index, 1);
    } else {
      alert('Debe mantener al menos una recomendación en la lista');
    }
  }

  /**
   * Formatea el input de minutos para mantener formato MM:SS
   */
  public formatearMinutos(event: any, index: number): void {
    let valor = event.target.value.replace(/[^0-9:]/g, '');
    
    // Eliminar múltiples dos puntos
    valor = valor.replace(/:+/g, ':');
    
    // Si no hay dos puntos y tiene más de 2 caracteres, agregar dos puntos
    if (!valor.includes(':') && valor.length > 2) {
      valor = valor.substring(0, 2) + ':' + valor.substring(2);
    }
    
    // Limitar a formato MM:SS
    if (valor.length > 5) {
      valor = valor.substring(0, 5);
    }
    
    // Validar rangos
    const partes = valor.split(':');
    if (partes.length === 2) {
      let minutos = parseInt(partes[0]) || 0;
      let segundos = parseInt(partes[1]) || 0;
      
      // Limitar minutos a 59
      if (minutos > 59) minutos = 59;
      // Limitar segundos a 59
      if (segundos > 59) segundos = 59;
      
      valor = String(minutos).padStart(2, '0') + ':' + String(segundos).padStart(2, '0');
    }
    
    this.listaCriterios[index].minutoHallazgo = valor;
    event.target.value = valor;
  }

  /**
   * Valida que el formulario esté completo
   */
  public formularioValido(): boolean {
    // Validar criterios
    const criteriosValidos = this.listaCriterios.every(criterio => 
      criterio.criterioGeneral !== '' && 
      criterio.criterioEspecifico !== '' && 
      criterio.minutoHallazgo.trim() !== '' &&
      /^[0-5]?[0-9]:[0-5][0-9]$/.test(criterio.minutoHallazgo)
    );

    // Validar recomendaciones
    const recomendacionesValidas = this.listaRecomendaciones.every(recomendacion => 
      recomendacion.recomendacion !== ''
    );

    // Validar riesgo
    const riesgoValido = this.riesgoSeleccionado !== '';

    return criteriosValidos && recomendacionesValidas && riesgoValido &&
           this.listaCriterios.length > 0 && this.listaRecomendaciones.length > 0;
  }

  /**
   * Limpia todo el formulario
   */
  public limpiarFormulario(): void {
    this.listaCriterios = [];
    this.listaRecomendaciones = [];
    this.riesgoSeleccionado = '';
    // Agregar elementos por defecto
    this.agregarCriterio();
    this.agregarRecomendacion();
  }

  /**
   * Guarda el diagnóstico
   */
  public guardarDiagnostico(): void {
    if (this.formularioValido()) {
      const datosParaGuardar = {
        criterios: this.listaCriterios,
        recomendaciones: this.listaRecomendaciones,
        riesgo: this.riesgoSeleccionado,
        fechaCreacion: new Date().toISOString()
      };

      console.log('Guardando diagnóstico:', datosParaGuardar);
      
      // Aquí implementar la lógica de guardado con el servicio
      alert('Diagnóstico guardado exitosamente');
    } else {
      alert('Por favor complete todos los campos obligatorios y verifique el formato de los minutos (MM:SS)');
    }
  }
}
