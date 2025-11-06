// Modelos para la Evaluación Toxicológica
// Catalogo de tipos y estructuras de datos
export type SiNo = 
    'SI' | 
    'NO';

export type ResultadoRapida = 
    'NEGATIVO' | 
    'POSITIVO' | 
    'PENDIENTE';

export type ResultadoAdulteracion = 
    'SIN ADULTERACIONES' | 
    'CON ADULTERACIONES';

export type Sustancia =
    'FENTANILO' | 
    'MARIHUANA' | 
    'COCAÍNA' | 
    'BENZODIACEPINAS' | 
    'METANFETAMINA' | 
    'ANFETAMINA';

export type Adulterante =
    'CREATININA' | 
    'NITRITO' | 
    'GLUTARALDEHIDO' | 
    'PH' | 
    'GRAVEDAD ESPECÍFICA';
    
export type ResultadoConfirmatorio = 
    'POSITIVO' | 
    'NEGATIVO' | 
    'PENDIENTE';

export interface SustanciaItem { sustancia: Sustancia; }
export interface AdulteranteItem { adulterante: Adulterante; }

export interface EstudioConfirmatorioItem {
  idEstudioConfirmatorio?: number; // Identificador interno del estudio confirmatorio

  fechaEnvio: string;      // ISO yyyy-MM-dd
  fechaResultado: string;  // ISO yyyy-MM-dd
  metabolito: Sustancia;
  resultado: ResultadoConfirmatorio;
}

export interface PrescripcionItem {
  idPrescripcion?: number;      // Identificador interno de la prescripción
  
  padecimiento: string;          // max 100
  medicamento: string;           // max 100
  cuentaReceta: SiNo;
  expedicion?: string;           // ISO yyyy-MM-dd (obligatorio si cuentaReceta=SI)
  nombreMedico?: string;         // max 150 (obligatorio si cuentaReceta=SI)
  cedulaProfesional?: string;    // max 20  (obligatorio si cuentaReceta=SI)
}

export interface EvaluacionToxicologicaDTO {
  idPrueba?: number;                                   // Identificador interno de la prueba
  // Resultado Toxicológico
  aplicaPruebaTox: SiNo;
  numeroCadenaCustodia?: string;                         // max 20 (obligatorio si aplica=SI)
  resultadoPruebaRapida?: ResultadoRapida;               // obligatorio si aplica=SI
  resultadoAdulteracion?: ResultadoAdulteracion;         // obligatorio si aplica=SI
  sustancias?: SustanciaItem[];                          // visible/obligatorio si resultadoPruebaRapida=POSITIVO
  adulterantes?: AdulteranteItem[];                      // visible/obligatorio si CON ADULTERACIONES

  // Estudio Confirmatorio
  retieneMuestra?: SiNo;                                  // visible si resultadoPruebaRapida=POSITIVO
  estudiosConfirmatorios?: EstudioConfirmatorioItem[];    // visible/obligatorio si retieneMuestra=SI

  // Prescripción Médica
  requiereMedicamentoControlado: SiNo;
  prescripciones?: PrescripcionItem[];                    // visible/obligatorio si requiereMedicamentoControlado=SI
}
