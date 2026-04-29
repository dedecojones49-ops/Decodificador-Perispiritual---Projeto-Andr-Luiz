import { ChakraType, ConnectionType, SensorReading, AnalysisResult } from './perispiritual-types';

export function analyzeReadings(
  current: SensorReading,
  previous: SensorReading | null,
  activeChakra: ChakraType
): AnalysisResult {
  const emfDelta = previous ? Math.abs(current.emf - previous.emf) : 0;
  const bioDelta = previous ? Math.abs(current.biometric - previous.biometric) : 0;

  // Thresholds for "sudden" change
  const EMF_THRESHOLD = 2.5; // uT
  const BIO_THRESHOLD = 5.0; // Hz

  let type = ConnectionType.BIOLOGICA;
  let intensity: 'Baixa' | 'Média' | 'Alta' = 'Baixa';

  if (bioDelta > BIO_THRESHOLD) {
    if (emfDelta > EMF_THRESHOLD) {
      type = ConnectionType.ESPIRITUAL;
      intensity = emfDelta > EMF_THRESHOLD * 2 ? 'Alta' : 'Média';
    } else {
      type = ConnectionType.BIOLOGICA;
      intensity = bioDelta > BIO_THRESHOLD * 2 ? 'Média' : 'Baixa';
    }
  }

  const result: AnalysisResult = {
    type,
    chakra: activeChakra,
    organ: getOrganByChakra(activeChakra),
    intensity,
    description: '',
    behavioralAnalysis: '',
  };

  // Populate descriptions based on provided guidelines
  populateDetails(result, current);

  return result;
}

function getOrganByChakra(chakra: ChakraType): string {
  switch (chakra) {
    case ChakraType.CORONARIO: return 'Cérebro (Glândula Pineal)';
    case ChakraType.FRONTAL: return 'Cérebro (Hipófise)';
    case ChakraType.LARINGEO: return 'Tireoide / Cordas Vocais';
    case ChakraType.CARDIACO: return 'Coração / Pulmões';
    case ChakraType.PLEXO_SOLAR: return 'Fígado / Estômago';
    case ChakraType.ESPLENICO: return 'Baço / Pâncreas';
    case ChakraType.BASICO: return 'Suprarrenais / Rins';
    default: return 'Geral';
  }
}

function populateDetails(result: AnalysisResult, current: SensorReading) {
  const isSpiritual = result.type === ConnectionType.ESPIRITUAL;

  if (result.chakra === ChakraType.PLEXO_SOLAR) {
    result.description = isSpiritual 
      ? 'Interferência externa detectada na malha gástrica.' 
      : 'Atividade metabólica intensa no sistema digestivo.';
    result.behavioralAnalysis = isSpiritual
      ? 'Assinatura de energias densas, possivelmente sofrimento ou raiva reprimida da entidade.'
      : 'Desequilíbrio físico isolado, recomendável repouso gástrico.';
  } else if (result.chakra === ChakraType.CARDIACO) {
    result.description = isSpiritual
      ? 'Oscilação rítmica síncrona com pico magnético.'
      : 'Taquicardia ou arritmia de origem fisiológica.';
    result.behavioralAnalysis = isSpiritual
      ? 'Campo saturado por emoções da entidade: ansiedade intensa ou forte afetividade.'
      : 'Resposta autonômica ao estresse físico.';
  } else if (result.chakra === ChakraType.FRONTAL) {
    result.description = isSpiritual
      ? 'Frequência cerebral modulada por campo externo.'
      : 'Atividade cognitiva elevada.';
    result.behavioralAnalysis = isSpiritual
      ? 'Tentativa de comunicação mental ou telepatia. O interlocutor busca sintonia.'
      : 'Foco mental intenso ou cefaleia tensional.';
  } else if (result.chakra === ChakraType.BASICO) {
    result.description = isSpiritual
      ? 'Sobrecarga súbita nas glândulas de defesa.'
      : 'Pico de cortisol biológico.';
    result.behavioralAnalysis = isSpiritual
      ? 'Alerta de perigo! Instinto de defesa perispiritual ativado.'
      : 'Estresse físico crônico ou fadiga adrenal.';
  } else {
    result.description = isSpiritual 
      ? `Conexão detectada no ${result.chakra}.` 
      : `Atividade orgânica no ${result.chakra}.`;
    result.behavioralAnalysis = isSpiritual
      ? 'Ajuste de sintonia perispiritual em progresso.'
      : 'Funcionamento biológico padrão.';
  }
  
  // Transmutation of technical data
  if (isSpiritual) {
    result.behavioralAnalysis += ` [Sensor: ${current.biometric.toFixed(1)}Hz / ${current.emf.toFixed(1)}uT]`;
  }
}
