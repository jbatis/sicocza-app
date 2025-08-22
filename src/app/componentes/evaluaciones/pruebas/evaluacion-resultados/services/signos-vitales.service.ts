import { Injectable } from '@angular/core';
import { Observable, of, throwError, delay } from 'rxjs';

export interface PadecimientoItem {
  id: number | null;
  sistema: string;       // select (máx 15)
  patologias: string;    // textarea 350
  estatusPadecimiento: string;       // textarea 500
}

export interface PruebaMedicaDTO {
  id?: number | null;
  // --- Sección: Signos Vitales ---
  pesoKg: number | null;
  tallaM: number | null;
  imc: number | null;
  tipoImc: string;
  presionArterial: string;
  frecuenciaCardiaca: number | null;
  glucosa: number | null;
  saturacionOxigeno: number | null;
  colTgl: string;

  // --- Sección: Exploración Física ---
  lentes: 'SI' | 'NO';
  cartaSnellenIzq: string;       // 20/10 ... 20/200
  cartaSnellenDer: string;       // 20/10 ... 20/200
  estenopeicoIzq: string;        // 20/10 ... 20/200
  estenopeicoDer: string;        // 20/10 ... 20/200

  // --- Resultado de Prueba Auditiva ---
  weberIzq: 'POSITIVO' | 'NEGATIVO';
  weberDer: 'POSITIVO' | 'NEGATIVO';
  rinneIzq: 'POSITIVO' | 'NEGATIVO';
  rinneDer: 'POSITIVO' | 'NEGATIVO';
  resultadoReflejos: string; // 1000 chars
  tatuajes: string;          // 5000 chars

  // --- Padecimientos (AJUSTADO) ---
  padecimientos: PadecimientoItem[];
  antecedentesFamiliares: string; // 5000 (asumido)

}
