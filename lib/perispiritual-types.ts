
export enum ChakraType {
  CORONARIO = 'Coronário',
  FRONTAL = 'Frontal',
  LARINGEO = 'Laríngeo',
  CARDIACO = 'Cardíaco',
  PLEXO_SOLAR = 'Plexo Solar',
  ESPLENICO = 'Esplênico',
  BASICO = 'Básico',
}

export enum ConnectionType {
  BIOLOGICA = 'Causa Biológica',
  ESPIRITUAL = 'Conexão Perispiritual Externa',
  DRENO_ENERGETICO = 'Dreno Energético',
  ESTIMULO_MENTAL = 'Estímulo Mental',
}

export interface SensorReading {
  emf: number; // MicroTesla (uT)
  biometric: number; // Hertz (Hz) or Frequency
  timestamp: number;
}

export interface AnalysisResult {
  type: ConnectionType;
  chakra: ChakraType;
  organ: string;
  intensity: 'Baixa' | 'Média' | 'Alta';
  description: string;
  behavioralAnalysis: string;
}
