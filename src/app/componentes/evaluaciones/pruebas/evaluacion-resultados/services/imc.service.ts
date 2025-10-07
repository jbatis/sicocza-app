import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ImcService {
  
  public calcularIMC(
    pesoKg: number | null | undefined, 
    tallaM: number | null | undefined): number | null {
    if (!pesoKg || !tallaM || tallaM <= 0) return null;
    const imc = pesoKg / (tallaM * tallaM);
    // Redondeo a 2 decimales (IMC pide 2 enteros y 2 decimales)
    return Math.round(imc * 100) / 100;
  }

  public clasificarIMC(imc: number | null | undefined): string {
    if (imc == null || !Number.isFinite(imc)) return '';
    if (imc < 18.5) return 'BAJO PESO';
    if (imc < 25)   return 'PESO NORMAL';
    if (imc < 30)   return 'PRE-OBESIDAD / SOBREPESO';
    if (imc < 35)   return 'OBESIDAD CLASE I';
    if (imc < 40)   return 'OBESIDAD CLASE II';
    return 'OBESIDAD CLASE III';
  }
}
