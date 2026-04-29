import { ChakraType } from './perispiritual-types';

export interface ChakraDetails {
  type: ChakraType;
  organs: string[];
  significance: string;
  imbalances: string[];
  fluidicColor: string;
}

export const CHAKRA_INFO: Record<ChakraType, ChakraDetails> = {
  [ChakraType.CORONARIO]: {
    type: ChakraType.CORONARIO,
    organs: ['Glândula Pineal', 'Córtex Cerebral'],
    significance: 'O "centro diretor" de todas as atividades, sede da mente e conexão direta com o Plano Espiritual superior.',
    imbalances: ['Desorientação espiritual', 'Obsessão complexa', 'Alienização mental'],
    fluidicColor: 'Violeta / Branco Brilhante',
  },
  [ChakraType.FRONTAL]: {
    type: ChakraType.FRONTAL,
    organs: ['Glândula Hipófise', 'Visão', 'Sistema Nervoso Central'],
    significance: 'Governa a percepção, a inteligência e o comando dos demais chakras. Sede da vidência e intuição.',
    imbalances: ['Confusão mental', 'Cegueira vibratória', 'Racionalismo excessivo'],
    fluidicColor: 'Índigo',
  },
  [ChakraType.LARINGEO]: {
    type: ChakraType.LARINGEO,
    organs: ['Tireoide', 'Garganta', 'Aparelho Fonador'],
    significance: 'Controlador da expressão, da fala e da respiração. Relaciona-se com a exteriorização do pensamento.',
    imbalances: ['Dificuldade de expressão fluídica', 'Verbalização tóxica', 'Disfunções tireoidianas'],
    fluidicColor: 'Azul Celeste',
  },
  [ChakraType.CARDIACO]: {
    type: ChakraType.CARDIACO,
    organs: ['Coração', 'Pulmões', 'Sistema Circulatório'],
    significance: 'Responsável pelo equilíbrio das emoções e sentimentos. Sede da caridade e da afetividade.',
    imbalances: ['Angústia profunda', 'Instabilidade emocional', 'Arritmias por influência externa'],
    fluidicColor: 'Verde',
  },
  [ChakraType.PLEXO_SOLAR]: {
    type: ChakraType.PLEXO_SOLAR,
    organs: ['Fígado', 'Estômago', 'Aparelho Digestivo'],
    significance: 'Processador de energias densas e resíduos emocionais. Ligado à vida vegetativa e ao sistema simpático.',
    imbalances: ['Acúmulo de fluidos amargos', 'Vulnerabilidade a vampirismo', 'Gastrites energéticas'],
    fluidicColor: 'Amarelo Ouro',
  },
  [ChakraType.ESPLENICO]: {
    type: ChakraType.ESPLENICO,
    organs: ['Baço', 'Pâncreas'],
    significance: 'Filtro de fluidos e distribuidor da vitalidade física. Absorve o prana para manter a reserva de energia.',
    imbalances: ['Lethargia fluídica', 'Anemia espiritual', 'Dreno acelerado de жизненная força'],
    fluidicColor: 'Laranja',
  },
  [ChakraType.BASICO]: {
    type: ChakraType.BASICO,
    organs: ['Glândulas Suprarrenais', 'Rins', 'Coluna Vertebral'],
    significance: 'Base da energia criativa e de sobrevivência. Responsável pela moldagem e fixação do perispírito.',
    imbalances: ['Medo paralisante', 'Insegurança existencial', 'Debilidade no chassi biológico'],
    fluidicColor: 'Vermelho Vibrante',
  },
};
