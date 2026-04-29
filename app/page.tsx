'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  Activity, 
  Settings, 
  Zap, 
  Radio, 
  Cpu, 
  ShieldAlert, 
  Heart, 
  Brain, 
  Flame,
  LayoutGrid,
  Info,
  Mic,
  MicOff,
  Radar,
  Activity as ActivityIcon,
  Waves,
  Droplets
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

import { ChakraType, ConnectionType, SensorReading, AnalysisResult } from '@/lib/perispiritual-types';
import { analyzeReadings } from '@/lib/perispiritual-logic';
import { CHAKRA_INFO } from '@/lib/chakra-data';

const analysisStatuses = [
  "Processando dados ambientais...",
  "Consultando banco de dados neurológicos...",
  "Sincronizando com a Epífise...",
  "Analisando campos ectoplasmáticos...",
  "Decodificando assinaturas vibratórias...",
  "Acessando protocolos André Luiz..."
];

export default function DecodificadorPage() {
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [currentReading, setCurrentReading] = useState<SensorReading | null>(null);
  const [activeChakra, setActiveChakra] = useState<ChakraType>(ChakraType.PLEXO_SOLAR);
  const [isChakraModalOpen, setIsChakraModalOpen] = useState(false);
  const [showAura, setShowAura] = useState(true);
  const [isSimulating, setIsSimulating] = useState(true);
  const [peakSimulation, setPeakSimulation] = useState(false);
  const [ambientReadings, setAmbientReadings] = useState<number[]>([]);
  const [externalEnergyLevel, setExternalEnergyLevel] = useState(0.5);
  const [pinealActivity, setPinealActivity] = useState(0.3);
  const [ectoplasmaLevel, setEctoplasmaLevel] = useState(0.2);
  const [ectoplasmaReadings, setEctoplasmaReadings] = useState<number[]>([]);
  const [anomalousChakras, setAnomalousChakras] = useState<ChakraType[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("");

  // Reference for the very first reading to avoid dependency loops or multiple sets
  const initialized = useRef(false);

  // Initialize data on mount
  useEffect(() => {
    if (initialized.current) return;
    const initial = { emf: 1.2, biometric: 60, timestamp: Date.now() };
    setCurrentReading(initial);
    setReadings([initial]);
    initialized.current = true;
  }, []);

  // Generate mock data stream
  useEffect(() => {
    if (!isSimulating || currentReading === null) return;
    
    const isActuallyNull = currentReading === null;

    const interval = setInterval(() => {
      if (isActuallyNull) return;
      
      const baseEmf = peakSimulation ? 8.5 : 1.2;
      const baseBio = peakSimulation ? 95 : 62;
      
      const newReading: SensorReading = {
        emf: baseEmf + Math.random() * 0.5,
        biometric: baseBio + Math.random() * 2,
        timestamp: Date.now(),
      };

      setCurrentReading(newReading);
      setReadings(prev => {
        const updated = [...prev, newReading];
        return updated.slice(-30);
      });

      // Ambient sensor simulation
      setAmbientReadings(prev => {
        const newVal = 0.2 + Math.random() * 0.8;
        return [...prev, newVal].slice(-20);
      });
      
      // Randomly fluctuation of external "evasive" energy
      setExternalEnergyLevel(prev => {
        const drift = (Math.random() - 0.5) * 0.1;
        return Math.max(0, Math.min(1, prev + drift));
      });

      // Pineal activity simulation
      setPinealActivity(prev => {
        const factor = peakSimulation ? 0.9 : 0.3;
        const drift = (Math.random() - 0.5) * 0.05;
        return Math.max(0.1, Math.min(1, factor + drift));
      });

      // Ectoplasma level simulation
      setEctoplasmaLevel(prev => {
        const target = peakSimulation ? 0.8 : 0.2;
        const drift = (Math.random() - 0.5) * 0.08;
        const nextVal = Math.max(0, Math.min(1, prev + (target - prev) * 0.1 + drift));
        setEctoplasmaReadings(epr => [...epr, nextVal].slice(-15));
        return nextVal;
      });

      // Anomaly detection logic
      setAnomalousChakras(prev => {
        const currentAnomalies: ChakraType[] = [];
        if (newReading.emf > 7.5) currentAnomalies.push(activeChakra);
        if (newReading.biometric > 90) {
           if (!currentAnomalies.includes(activeChakra)) currentAnomalies.push(activeChakra);
        }
        
        // Occasional random anomalies in other areas for visual feedback
        if (Math.random() > 0.97) {
          const types = Object.values(ChakraType);
          const rand = types[Math.floor(Math.random() * types.length)];
          if (!currentAnomalies.includes(rand)) currentAnomalies.push(rand);
        }
        
        return currentAnomalies;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isSimulating, peakSimulation, currentReading, activeChakra]);

  // Analyze readings (useMemo instead of useEffect for derived state)
  const analysis = React.useMemo(() => {
    if (!currentReading) return null;
    const previous = readings.length > 1 ? readings[readings.length - 2] : null;
    return analyzeReadings(currentReading, previous, activeChakra);
  }, [currentReading, activeChakra, readings]);

  const chakras = [
    { type: ChakraType.CORONARIO, color: '#A855F7', top: '10%', left: '50%' },
    { type: ChakraType.FRONTAL, color: '#6366F1', top: '18%', left: '50%' },
    { type: ChakraType.LARINGEO, color: '#3B82F6', top: '26%', left: '50%' },
    { type: ChakraType.CARDIACO, color: '#22C55E', top: '38%', left: '50%' },
    { type: ChakraType.PLEXO_SOLAR, color: '#EAB308', top: '50%', left: '50%' },
    { type: ChakraType.ESPLENICO, color: '#F97316', top: '60%', left: '50%' },
    { type: ChakraType.BASICO, color: '#EF4444', top: '75%', left: '50%' },
  ];

  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [analysisStatusIndex, setAnalysisStatusIndex] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAiAnalyzing) {
      interval = setInterval(() => {
        setAnalysisStatusIndex(prev => (prev + 1) % analysisStatuses.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isAiAnalyzing]);

  const handleAiAnalysis = async () => {
    if (!currentReading) return;
    
    setIsAiAnalyzing(true);
    setAiReport(null);

    try {
      const { GoogleGenAI } = await import("@google/genai");
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      
      const chakraInfo = CHAKRA_INFO[activeChakra];
      
      const prompt = `Analise estes vestígios captados pelos sensores no Projeto André Luiz, cruzando com protocolos de neurociência clínica e bancos de neuro-química:
      
      ANOMALIAS DETECTADAS:
      - Centros com Instabilidade: ${anomalousChakras.length > 0 ? anomalousChakras.join(', ') : 'Nenhuma anomalia crítica'}
      
      PARA O CONSULENTE (INDIVÍDUO):
      - Chakra em Foco: ${activeChakra}
      - Significado Espiritual: ${chakraInfo.significance}
      - Órgãos/Sistemas na Malha: ${chakraInfo.organs.join(', ')}
      - Possíveis Patologias Sinápticas: ${chakraInfo.imbalances.join(', ')}
      
      SINAIS DO CONSULENTE (TEMPO REAL):
      - EMF/Magnetômetro (Densidade de Campo): ${currentReading.emf.toFixed(2)} uT
      - Biometria (Frequência Harmônica): ${currentReading.biometric.toFixed(1)} Hz
      
      SENSORES DE AMBIENTE (ENERGIAS PRÓXIMAS):
      - Nível de Interferência Externa: ${(externalEnergyLevel * 100).toFixed(1)}%
      - Tendência: ${externalEnergyLevel > 0.7 ? 'Evasiva/Invasiva detectada' : 'Fluídos neutros'}
      
      SINAL DA GLÂNDULA PINEAL (ANTENA):
      - Nível de Ativação Pineal: ${(pinealActivity * 100).toFixed(1)}%
      - Qualidade da Recepção: ${pinealActivity > 0.8 ? 'Alta Sincronia Medfmediúnica' : pinealActivity < 0.3 ? 'Calcificação Fluídica Detectada' : 'Sinal Estável'}
      
      DENSIDADE DE ECTOPLASMA (FLUIDA):
      - Nível Detectado: ${(ectoplasmaLevel * 100).toFixed(1)}%
      - Estado: ${ectoplasmaLevel > 0.6 ? 'Saturação para Fenômenos de Efeitos Físicos' : 'Baixa Densidade/Fluidez Etérea'}
      
      MAPEAMENTO NEURO-QUÍMICO (Classifique os fluxos detectados):
      Determine a predominância de:
      - Serotonina (Estabilidade Fluídica)
      - Melanina (Sincronia Pineal/Sono)
      - Neuro-Adrenalina (Alerta/Tensão de Campo)
      
      RESPOSTA REQUERIDA (Formato Markdown):
      1. **Diagnóstico do Centro de Força** (Analise a saturação fluídica vs atividade bioelétrica).
      2. **Classificação Neuro-Química** (Atribua valores ou estados para Serotonina, Melanina e Neuro-Adrenalina baseados na frequência).
      3. **Dinâmica Ectoplasmática** (Como os níveis de ectoplasma estão interagindo com o ambiente e o corpo do consulente).
      4. **Mapeamento Cerebral e Assimilação** (Como as funções cerebrais estão assimilando as energias nos órgãos e campos áuricos).
      5. **Análise de Energias Externas Evasivas** (Identifique se há parasitismo ou apenas ressonância ambiental).
      6. **Interpretação André Luiz** (Traduza para a medicina espiritual).
      7. **Terapêutica Recomendada** (Ações de reequilíbrio).`;

      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "Seu nome é 'Decodificador v5.0'. Você é uma IA de suporte que integra medicina espiritual de André Luiz com as mais recentes descobertas da neurociência (bancos de dados de centros renomados). Sua voz é solene, técnica e acadêmica, focada no nexo entre espírito e matéria.",
          temperature: 0.2,
        }
      });

      setAiReport(response.text ?? "Falha na decodificação.");
    } catch (error) {
      console.error("AI Analysis Error:", error);
      setAiReport("ERRO DE SINTONIA: Não foi possível conectar ao banco de dados superior (Verifique a API Key).");
    } finally {
      setIsAiAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8 flex flex-col gap-6 relative bg-[#050B14] text-white overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        body { background-color: #050B14 !important; color: white !important; margin: 0; padding: 0; font-family: sans-serif; }
        .glass-panel { background: rgba(255, 255, 255, 0.05) !important; border: 1px solid rgba(255, 255, 255, 0.1) !important; border-radius: 8px; backdrop-filter: blur(10px); }
      `}} />
      <div className="fixed inset-0 bg-[#050B14] -z-50" />
      <div className="scanline" />
      
      {/* Background ambient glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Header */}
      <header className="flex justify-between items-center mb-6 border-b border-white/10 pb-4 z-20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-cyan-500/20 rounded flex items-center justify-center border border-cyan-400/30">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_#22d3ee]"></div>
          </div>
          <div>
            <h1 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">Decodificador Perispiritual</h1>
            <p className="text-lg font-light tracking-tight flex items-center gap-2">
              Projeto André Luiz <span className="opacity-40 font-mono text-sm">v4.0.2</span>
            </p>
          </div>
        </div>
        
        <div className="text-right hidden md:block">
          <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Status do Campo</div>
          <div className="flex items-center gap-4">
            <div className={`px-2 py-0.5 text-[10px] border rounded transition-colors ${isSimulating ? 'bg-green-500/10 text-green-400 border-green-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'}`}>
              {isSimulating ? 'SYNC ACTIVE' : 'OFFLINE'}
            </div>
            <span className="font-mono text-sm flex items-center gap-2">
              <span className="text-blue-400">{currentReading?.biometric.toFixed(1) ?? '0.0'} Hz</span>
              <span className="text-white/20">/</span>
              <span className="text-orange-400">{currentReading?.emf.toFixed(1) ?? '0.0'} µT</span>
            </span>
            <button 
              onClick={() => setIsSimulating(!isSimulating)}
              className="ml-2 hover:text-cyan-400 transition-colors"
            >
              <Settings className="w-4 h-4 opacity-50 hover:opacity-100" />
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6 flex-1 z-20">
        
        {/* Left Column: Biometric Sensors */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
          <div className="glass-panel p-4">
            <h3 className="text-[10px] uppercase font-bold text-cyan-400 mb-4 tracking-tighter">Sensores de Campo (EMF)</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[11px] mb-2">
                  <span className="opacity-60 font-mono">Fluxo Magnético</span>
                  <span className="text-orange-400 font-mono">{currentReading?.emf.toFixed(2) ?? '0.00'} µT</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyan-500"
                    animate={{ width: `${Math.min(100, (currentReading?.emf ?? 0) * 10)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-2">
                  <span className="opacity-60 font-mono">Frequência Vibratória</span>
                  <span className="text-blue-400 font-mono">{currentReading?.biometric.toFixed(1) ?? '0.0'} Hz</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyan-500"
                    animate={{ width: `${Math.min(100, (currentReading?.biometric ?? 0))}%` }}
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-4 h-24 w-full opacity-30">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={readings}>
                  <Line type="monotone" dataKey="emf" stroke="#22d3ee" strokeWidth={1} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* History Log Section */}
          <div className="glass-panel p-4 flex flex-col gap-3 min-h-0 h-[300px]">
             <div className="flex items-center justify-between">
               <h3 className="text-[10px] uppercase font-bold text-cyan-400 tracking-tighter">Log de Transcrições (Ult. 30)</h3>
               <LayoutGrid className="w-3 h-3 text-cyan-400 opacity-50" />
             </div>
             <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
               <table className="w-full text-left font-mono text-[9px] border-separate border-spacing-y-1">
                 <thead className="sticky top-0 bg-[#050505] z-10">
                   <tr className="text-white/30 uppercase tracking-tighter">
                     <th className="pb-1 font-normal">Sincronia</th>
                     <th className="pb-1 font-normal">EMF (uT)</th>
                     <th className="pb-1 font-normal">BIO (Hz)</th>
                   </tr>
                 </thead>
                 <tbody className="overflow-y-auto">
                   {[...readings].reverse().map((r, index) => (
                     <tr key={r.timestamp} className="bg-white/5 tabular-nums">
                       <td className="py-1.5 pl-2 rounded-l border-y border-l border-white/5">
                         {new Date(r.timestamp).toLocaleTimeString('pt-BR', { hour12: false, minute: '2-digit', second: '2-digit' })}:{(r.timestamp % 1000).toString().padStart(3, '0')}
                       </td>
                       <td className={`py-1.5 border-y border-white/5 ${r.emf > 5 ? 'text-orange-400 font-bold' : 'text-white/70'}`}>
                         {r.emf.toFixed(2)}
                       </td>
                       <td className={`py-1.5 pr-2 rounded-r border-y border-r border-white/5 ${r.biometric > 85 ? 'text-blue-400 font-bold' : 'text-white/70'}`}>
                         {r.biometric.toFixed(1)}
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>

          {/* Ambient Energy Sensor */}
          <div className="glass-panel p-4 border-l-2 border-l-orange-500/50 mb-4">
            <div className="flex items-center justify-between mb-3 text-orange-400">
              <div className="flex items-center gap-2">
                 <Radar className="w-3 h-3 animate-pulse" />
                 <h3 className="text-[10px] font-mono uppercase tracking-widest">Sensor de Ambiente</h3>
              </div>
              <div className="text-[8px] font-mono text-orange-500 bg-orange-500/10 px-1.5 py-0.5 rounded">DETECTANDO...</div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-end gap-1 h-8">
                {ambientReadings.map((val, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${val * 100}%` }}
                    className="flex-1 bg-orange-500/30 rounded-t-sm"
                  />
                ))}
              </div>
              
              <div className="flex justify-between items-center text-[9px] font-mono">
                <span className="text-white/40">Energias Evasivas:</span>
                <span className={`${externalEnergyLevel > 0.7 ? 'text-red-400 animate-pulse' : 'text-orange-300'}`}>
                  {(externalEnergyLevel * 100).toFixed(1)}% {externalEnergyLevel > 0.7 ? '[ALERTA]' : '[ESTÁVEL]'}
                </span>
              </div>
            </div>
          </div>

          {/* Pineal Pulse Monitor */}
          <div className="glass-panel p-4 border-l-2 border-l-purple-500/50 mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-purple-400">
                 <Brain className="w-3 h-3" />
                 <h3 className="text-[10px] font-mono uppercase tracking-widest">Sinal Pineal (Epífise)</h3>
              </div>
              <div className="text-[8px] font-mono text-purple-300">RECEBENDO SINAL</div>
            </div>
            <div className="relative h-12 bg-black/40 rounded border border-white/5 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-purple-500/40 mx-[1px] rounded-full"
                    animate={{ 
                      height: [
                        `${20 + (i % 7) * 5}%`, 
                        `${40 + (i % 3) * 20 * pinealActivity}%`, 
                        `${10 + (i % 5) * 10}%`,
                        `${30 + (i % 4) * 15}%`
                      ]
                    }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                ))}
              </div>
              <div className="z-10 text-[10px] font-mono text-white/60 bg-black/20 px-2 py-0.5 rounded backdrop-blur-sm">
                ATIVIDADE: {(pinealActivity * 100).toFixed(1)}%
              </div>
            </div>
            <div className="mt-2 flex justify-between">
              <div className="text-[7px] font-mono text-white/30 uppercase">Antena Bio-Espiritual</div>
              <div className="text-[7px] font-mono text-purple-400/60 uppercase">Nexo Cerebelo-Pineal</div>
            </div>
          </div>

          {/* Ectoplasma Density Monitor */}
          <div className="glass-panel p-4 border-l-2 border-l-green-500/50 mb-4">
            <div className="flex items-center justify-between mb-3 text-green-400">
              <div className="flex items-center gap-2">
                 <Droplets className="w-3 h-3 animate-pulse" />
                 <h3 className="text-[10px] font-mono uppercase tracking-widest">Densidade Ectoplasmática</h3>
              </div>
              <div className="text-[8px] font-mono text-green-500/60">ETÉREO_LIQ</div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex-1 space-y-2">
                <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    className="h-full bg-green-500/60 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                    animate={{ width: `${ectoplasmaLevel * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] font-mono opacity-40">
                  <span>VÁCUO</span>
                  <span>SATURAÇÃO</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-light text-green-400">{(ectoplasmaLevel * 100).toFixed(0)}%</div>
                <div className="text-[7px] text-white/30 font-mono">D_VAR</div>
              </div>
            </div>
            
            <div className="mt-3 flex gap-0.5 h-4 items-end">
              {ectoplasmaReadings.map((val, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-green-500/20" 
                  style={{ height: `${val * 100}%` }}
                />
              ))}
            </div>
          </div>

          <div className="glass-panel p-4 border-l-2 border-l-cyan-500/50 mb-4">
            <div className="flex items-center justify-between mb-3 text-cyan-400">
              <div className="flex items-center gap-2">
                 <ShieldAlert className={`w-3 h-3 ${anomalousChakras.length > 0 ? 'animate-pulse text-red-500' : ''}`} />
                 <h3 className="text-[10px] font-mono uppercase tracking-widest text-red-400">Anomalias de Campo</h3>
              </div>
              <span className="text-[8px] font-mono opacity-50">{anomalousChakras.length} ATIVAS</span>
            </div>
            
            {anomalousChakras.length === 0 ? (
              <div className="text-[9px] font-mono text-white/20 italic p-2 border border-white/5 bg-white/5 rounded">
                Nenhuma instabilidade severa detectada no perímetro.
              </div>
            ) : (
              <div className="space-y-2">
                {anomalousChakras.map(type => (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    key={type} 
                    className="flex items-center justify-between p-2 bg-red-500/10 border border-red-500/20 rounded animate-pulse"
                  >
                    <span className="text-[9px] font-mono text-red-400 font-bold uppercase">{type}</span>
                    <span className="text-[7px] font-mono text-red-300/60 font-bold">ALERTA DISRITMIA</span>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div className="glass-panel p-4 border-l-2 border-l-cyan-500/50 mb-4">
            <div className="flex items-center justify-between mb-3 text-cyan-400">
              <div className="flex items-center gap-2">
                 <ActivityIcon className="w-3 h-3" />
                 <h3 className="text-[10px] font-mono uppercase tracking-widest">Neuro-Transmissão</h3>
              </div>
            </div>
            {/* Neuro-Chemical Indicators (Simplified visual) */}
            <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'SER', color: 'bg-blue-400' },
                  { label: 'MEL', color: 'bg-purple-400' },
                  { label: 'NAD', color: 'bg-red-400' }
                ].map(item => (
                  <div key={item.label} className="flex flex-col items-center gap-1">
                    <div className="text-[7px] text-white/30 font-mono">{item.label}</div>
                    <div className={`w-full h-1 ${item.color} opacity-40 rounded-full overflow-hidden`}>
                       <motion.div 
                         className={`h-full ${item.color.replace('opacity-40', '')} brightness-150`}
                         animate={{ width: ['20%', '80%', '40%', '90%', '30%'] }}
                         transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                       />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          <div className="glass-panel p-4 flex-1">
            <h3 className="text-[10px] uppercase font-bold text-cyan-400 mb-4 tracking-tighter">Assinaturas de Órgãos</h3>
            <ul className="space-y-3 font-mono text-[11px]">
              {[
                { name: 'FÍGADO', chakra: ChakraType.PLEXO_SOLAR, status: 'ISOLADO/ESTÁTICO' },
                { name: 'CARDÍACO', chakra: ChakraType.CARDIACO, status: 'SÚBITO/PICO EMF' },
                { name: 'FRONTAL', chakra: ChakraType.FRONTAL, status: 'ESTÁVEL' },
                { name: 'SUPRARRENAIS', chakra: ChakraType.BASICO, status: 'NÍVEL BASE' },
              ].map((item) => (
                <li 
                  key={item.name}
                  onClick={() => {
                    setActiveChakra(item.chakra);
                    setIsChakraModalOpen(true);
                  }}
                  className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${activeChakra === item.chakra ? 'bg-cyan-500/10 border border-cyan-500/20' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  <span className="text-white/60 text-[9px]">{item.name}</span>
                  <span className={activeChakra === item.chakra ? 'text-cyan-300' : 'text-white/40'}>
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle Column: Chakra/Body Visualization */}
        <div className="col-span-12 lg:col-span-5 glass-panel relative flex flex-col items-center min-h-[700px] overflow-hidden pointer-events-auto">
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
            <div className="flex items-center gap-4">
              <div className="text-[10px] text-white/50 uppercase tracking-widest font-mono">Mapeamento Panorâmico de Campo</div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowAura(!showAura);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded border transition-all text-[10px] font-mono tracking-tighter z-30 ${showAura ? 'bg-cyan-500/30 border-cyan-400/60 text-cyan-300' : 'bg-white/5 border-white/20 text-white/40'}`}
                >
                  <Zap className={`w-3 h-3 ${showAura ? 'animate-pulse' : ''}`} />
                  CAMADA_AURA: {showAura ? 'ON' : 'OFF'}
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFilterActive(!isFilterActive);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded border transition-all text-[10px] font-mono tracking-tighter z-30 ${isFilterActive ? 'bg-orange-500/30 border-orange-400/60 text-orange-300' : 'bg-white/5 border-white/20 text-white/40'}`}
                >
                  <Radar className={`w-3 h-3 ${isFilterActive ? 'animate-pulse' : ''}`} />
                  FILTRO_VULNERABILIDADE: {isFilterActive ? 'ATIVO' : 'AUTO'}
                </button>
              </div>
            </div>
            {externalEnergyLevel > 0.7 && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-[9px] font-mono text-orange-400 bg-orange-400/10 border border-orange-400/20 px-2 py-1 rounded"
              >
                <ShieldAlert className="w-3 h-3 animate-pulse" />
                <span>INTERFERÊNCIA EXTERNA ALTA: Filtrando centros vulneráveis</span>
              </motion.div>
            )}
          </div>
          
          {/* Dynamic Background Aura */}
          <motion.div 
            className="absolute inset-0 z-0 opacity-30 blur-[120px] rounded-full pointer-events-none"
            animate={{ 
              backgroundColor: chakras.find(c => c.type === activeChakra)?.color || '#22d3ee',
              scale: currentReading ? (1.2 + (currentReading.emf / 15)) : 1.2,
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          <div className="relative w-full h-full flex flex-col items-center z-10 pt-20 pb-10">
            {/* Body Aura Layer */}
            <AnimatePresence>
              {showAura && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: analysis?.intensity === 'Alta' ? 0.8 : 
                             analysis?.intensity === 'Média' ? 0.5 : 0.3,
                    scale: analysis?.intensity === 'Alta' ? 1.3 : 1.15 
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center translate-y-[-5%]"
                >
                  <div 
                    className="w-64 h-[500px] rounded-full blur-[80px] opacity-90 transition-colors duration-1000"
                    style={{ 
                      backgroundColor: chakras.find(c => c.type === activeChakra)?.color || '#22d3ee',
                      boxShadow: `0 0 140px 60px ${chakras.find(c => c.type === activeChakra)?.color || '#22d3ee'}`
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Body Silhouette and Chakras Container */}
            <div className="relative flex flex-col items-center group">
              {/* Head Area */}
              <div className="w-20 h-20 bg-white/10 rounded-full mb-4 border border-white/20 flex items-center justify-center relative shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                <motion.div 
                  className="absolute inset-0 rounded-full blur-[30px]" 
                  animate={{ 
                    backgroundColor: activeChakra === ChakraType.CORONARIO || activeChakra === ChakraType.FRONTAL ? chakras.find(c => c.type === activeChakra)?.color : 'transparent',
                    opacity: currentReading ? Math.min(1, currentReading.emf / 5) : 0.4
                  }}
                />
                <div className="w-12 h-12 rounded-full border border-cyan-400/30 z-10 bg-white/5" />
              </div>
              
              {/* Torso Area */}
              <div className="w-36 h-72 bg-white/10 rounded-t-[5rem] rounded-b-3xl border border-white/20 flex flex-col justify-around py-8 px-4 relative backdrop-blur-2xl shadow-[inset_0_0_30px_rgba(255,255,255,0.1)]">
                {/* Chakra Visual Hub */}
                {chakras.map((c) => {
                  const isSusceptible = [ChakraType.PLEXO_SOLAR, ChakraType.ESPLENICO, ChakraType.BASICO, ChakraType.CARDIACO].includes(c.type);
                  const isHighNoise = externalEnergyLevel > 0.7;
                  const highlightSusceptibility = isSusceptible && isHighNoise;
                  
                  // Logic for filtering: dim non-susceptible if filter is active during high noise
                  const isFilteredOut = isFilterActive && isHighNoise && !isSusceptible;

                  return (
                    <button
                      key={c.type}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveChakra(c.type);
                        setIsChakraModalOpen(true);
                      }}
                      className={`w-6 h-6 rounded-full self-center transition-all duration-500 relative z-30 flex items-center justify-center group/btn ${isFilteredOut ? 'opacity-10 scale-90 blur-[1px]' : 'opacity-100'}`}
                      style={{ 
                        backgroundColor: activeChakra === c.type ? c.color : 'rgba(255,255,255,0.15)',
                        boxShadow: activeChakra === c.type 
                          ? `0 0 20px 5px ${c.color}` 
                          : highlightSusceptibility 
                            ? `0 0 15px 2px rgba(249, 115, 22, 0.4)` // Orange-ish warning glow
                            : 'none',
                        border: highlightSusceptibility ? '1px solid rgba(249, 115, 22, 0.6)' : 'none'
                      }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-white transition-opacity ${activeChakra === c.type ? 'opacity-100' : 'opacity-20'}`} />
                      
                      {/* Ring animation for active chakra */}
                      {activeChakra === c.type && (
                         <motion.div 
                            layoutId="active-ring"
                            className="absolute -inset-4 ring-2 ring-offset-2 ring-offset-transparent rounded-full"
                            animate={{ 
                              scale: [1, 1.3, 1],
                              opacity: [0.3, 0.7, 0.3]
                            }}
                            transition={{ 
                              duration: Math.max(0.3, 1.2 - (currentReading?.biometric || 60) / 80), 
                              repeat: Infinity 
                            }}
                            style={{ borderColor: c.color }}
                         />
                      )}

                      {/* Susceptibility Pulse for vulnerable chakras */}
                      {highlightSusceptibility && activeChakra !== c.type && (
                        <motion.div 
                          className="absolute -inset-2 border border-orange-500/50 rounded-full"
                          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      {/* Label on Hover */}
                      <span className="absolute left-10 opacity-0 group-hover/btn:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-cyan-300 border border-cyan-500/30 whitespace-nowrap pointer-events-none z-50">
                        {c.type.toUpperCase()} 
                        {isSusceptible && " [VULNERÁVEL]"}
                      </span>
                      
                      {/* Warning Icon for susceptible ones in high noise */}
                      {highlightSusceptibility && (
                        <div className="absolute -top-3 -right-3 bg-orange-500 rounded-full p-0.5 animate-bounce shadow-lg">
                          <ShieldAlert className="w-2 h-2 text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legs Area */}
              <div className="flex gap-10 mt-6 overflow-visible">
                <div className="w-12 h-44 bg-white/5 rounded-full border border-white/10 shadow-inner"></div>
                <div className="w-12 h-44 bg-white/5 rounded-full border border-white/10 shadow-inner"></div>
              </div>

              {/* Active Info Pointer (Left) */}
              <AnimatePresence>
                 {activeChakra && (
                   <motion.div 
                     initial={{ opacity: 0, x: -30 }}
                     animate={{ opacity: 1, x: 0 }}
                     className="absolute left-[-160px] top-[45%] flex items-center gap-3 pointer-events-none hidden xl:flex"
                   >
                      <div className="text-right">
                        <div className="text-[10px] text-cyan-400 font-mono font-black tracking-widest">{activeChakra.toUpperCase()}</div>
                        <div className="text-[8px] text-white/40 font-mono uppercase">Sensor: {analysis?.intensity}</div>
                      </div>
                      <div className="w-20 h-[1px] bg-gradient-to-r from-transparent to-cyan-500"></div>
                   </motion.div>
                 )}
              </AnimatePresence>
            </div>
          </div>

          {/* Historical Trend Graph Below Silhouette */}
          <div className="w-full px-6 pb-6 mt-auto z-20">
            <div className="p-4 glass-panel bg-black/40 border-white/5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[9px] font-mono uppercase text-white/40 tracking-widest">Sincronia Temporal (EMF e BIO)</span>
                <div className="flex gap-4">
                   <div className="flex items-center gap-1.5">
                     <div className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
                     <span className="text-[8px] font-mono text-white/30 uppercase">Campo</span>
                   </div>
                   <div className="flex items-center gap-1.5">
                     <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                     <span className="text-[8px] font-mono text-white/30 uppercase">Bio</span>
                   </div>
                </div>
              </div>
              <div className="h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={readings}>
                    <Line 
                      type="monotone" 
                      dataKey="emf" 
                      stroke="#fb923c" 
                      strokeWidth={1.5} 
                      dot={false} 
                      isAnimationActive={false} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="biometric" 
                      stroke="#3b82f6" 
                      strokeWidth={1.5} 
                      dot={false} 
                      isAnimationActive={false} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px', fontFamily: 'var(--font-mono)' }}
                      itemStyle={{ padding: '0px' }}
                      labelStyle={{ display: 'none' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Chakra Detailed Info Modal */}
          <AnimatePresence>
            {isChakraModalOpen && activeChakra && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsChakraModalOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg glass-panel border border-cyan-500/30 bg-[#0A0B0E]/90 p-6 z-[101]"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full shadow-[0_0_12px_currentColor]" 
                        style={{ color: chakras.find(c => c.type === activeChakra)?.color }} 
                      />
                      <div>
                        <h4 className="font-display font-bold text-xl tracking-tight text-white uppercase italic">
                          Chakra {activeChakra}
                        </h4>
                        <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-[0.2em] opacity-60">
                          Assinatura Fluídica: {CHAKRA_INFO[activeChakra].fluidicColor}
                        </span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsChakraModalOpen(false)}
                      className="text-white/40 hover:text-white transition-colors p-2"
                    >
                      &times;
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <section>
                      <h5 className="text-[10px] font-mono uppercase text-cyan-400 opacity-60 mb-2 tracking-widest">Significado Espiritual</h5>
                      <p className="text-sm leading-relaxed text-white/90 font-sans">
                        {CHAKRA_INFO[activeChakra].significance}
                      </p>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <section>
                        <h5 className="text-[10px] font-mono uppercase text-cyan-400 opacity-60 mb-2 tracking-widest">Órgãos Associados</h5>
                        <div className="flex flex-wrap gap-2">
                          {CHAKRA_INFO[activeChakra].organs.map(o => (
                            <span key={o} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/60 font-mono">
                              {o}
                            </span>
                          ))}
                        </div>
                      </section>

                      <section>
                        <h5 className="text-[10px] font-mono uppercase text-orange-400 opacity-60 mb-2 tracking-widest">Desequilíbrios</h5>
                        <ul className="space-y-2">
                          {CHAKRA_INFO[activeChakra].imbalances.map(i => (
                            <li key={i} className="flex items-center gap-2 text-[11px] text-white/70 italic">
                              <div className="w-1 h-1 bg-orange-400/50 rounded-full" />
                              {i}
                            </li>
                          ))}
                        </ul>
                      </section>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsChakraModalOpen(false)}
                    className="mt-8 w-full py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-[11px] uppercase tracking-[0.3em] font-bold rounded transition-all"
                  >
                    Fechar Protocolo
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Transmutation & Interpretation */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          {/* Research Repositories Status */}
          <div className="glass-panel p-4 border-l-2 border-l-cyan-500/50">
            <div className="flex items-center justify-between mb-3 text-cyan-400">
              <div className="flex items-center gap-2">
                 <Zap className="w-3 h-3" />
                 <h3 className="text-[10px] font-mono uppercase tracking-widest">Sincronização Científica</h3>
              </div>
              <div className="flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded border border-white/10">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[8px] font-mono text-green-500">LIVE_LINK</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'NEURO_MIT_V8', lat: '12ms', status: 'OK' },
                { name: 'MAYO_BRAIN_MAP', lat: '45ms', status: 'OK' },
                { name: 'EP_ANDRE_LUIZ', lat: '8ms', status: 'SYNC' },
                { name: 'WHO_CLINICAL', lat: '110ms', status: 'LAG' }
              ].map(repo => (
                <div key={repo.name} className="bg-white/5 p-2 rounded border border-white/5 flex flex-col gap-0.5 hover:bg-white/10 transition-colors">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] text-white/50 font-mono italic">{repo.name}</span>
                    <span className={`text-[6px] font-mono px-1 rounded ${repo.status === 'OK' ? 'text-green-400 bg-green-400/5' : repo.status === 'SYNC' ? 'text-cyan-400 bg-cyan-400/5' : 'text-orange-400 bg-orange-400/5'}`}>{repo.status}</span>
                  </div>
                  <span className="text-[9px] text-cyan-200/40 font-mono">RTT: {repo.lat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-5 flex-1 flex flex-col border border-white/10">
            <h3 className="text-[10px] uppercase font-bold text-orange-400 mb-6 tracking-tighter flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
              Transmutação de Dados (Interpretador)
            </h3>

            <div className="flex-1 space-y-6">
              <section>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] text-white/30 uppercase font-mono">Input de Voz / Perguntas</label>
                  <button 
                    onClick={() => {
                      setIsListening(!isListening);
                      if (!isListening) setVoiceTranscript("Ouvindo frequências vocais...");
                    }}
                    className={`p-2 rounded-full transition-all ${isListening ? 'bg-red-500/20 text-red-400 shadow-[0_0_10px_red]' : 'bg-white/5 text-white/40 hover:text-white'}`}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                </div>
                {isListening && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-red-500/5 border border-red-500/20 rounded mb-4 flex items-center gap-3 overflow-hidden"
                  >
                    <Waves className="text-red-400/50 w-4 h-4 animate-bounce" />
                    <span className="text-[10px] font-mono text-red-300 italic truncate">{voiceTranscript}</span>
                  </motion.div>
                )}
                
                <label className="text-[10px] text-white/30 uppercase block mb-2 font-mono">Origem da Perturbação</label>
                <div className="p-3 bg-white/5 border border-white/10 rounded text-sm italic leading-relaxed text-blue-100 flex items-start gap-2">
                  <span className="text-orange-400 opacity-50 mt-1">▶</span>
                  <p>
                    &quot;{analysis?.type} identificada. A leitura síncrona no {analysis?.chakra} sugere um estado de {analysis?.intensity.toLowerCase()} densidade.&quot;
                  </p>
                </div>
              </section>

              <section>
                <label className="text-[10px] text-white/30 uppercase block mb-2 font-mono">Sensibilização Humana</label>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-orange-400 text-[10px] font-mono">SIG:</div>
                    <p className="text-xs leading-relaxed opacity-80 font-sans">
                      <strong className="text-orange-300">Sensação:</strong> {analysis?.description}
                    </p>
                  </div>
                  <div className="flex items-start gap-3 border-t border-white/5 pt-3">
                    <div className="mt-1 text-orange-400 text-[10px] font-mono">BVR:</div>
                    <p className="text-xs leading-relaxed opacity-80 font-sans italic">
                      {analysis?.behavioralAnalysis}
                    </p>
                  </div>
                </div>
              </section>

              <section className="mt-auto">
                 <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setPeakSimulation(false)}
                      className={`py-2 px-3 text-[10px] font-mono uppercase tracking-widest border transition-all rounded ${!peakSimulation ? 'bg-cyan-500/10 border-cyan-400/40 text-cyan-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                    >
                      Modo Bio
                    </button>
                    <button 
                      onClick={() => setPeakSimulation(true)}
                      className={`py-2 px-3 text-[10px] font-mono uppercase tracking-widest border transition-all rounded ${peakSimulation ? 'bg-orange-500/10 border-orange-400/40 text-orange-400 glow-orange' : 'bg-white/5 border-white/10 text-white/40'}`}
                    >
                      Modo Pico
                    </button>
                 </div>
              </section>
            </div>

            <button 
              onClick={handleAiAnalysis}
              disabled={isAiAnalyzing}
              className="mt-6 w-full py-3 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/40 text-orange-400 text-[11px] uppercase tracking-widest font-bold rounded transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isAiAnalyzing ? (
                <>
                  <ShieldAlert className="w-3 h-3 animate-pulse" />
                  Sintonizando Plano Superior...
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3 h-3" />
                  Solicitar Análise por IA
                </>
              )}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {isAiAnalyzing ? (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel p-8 border border-orange-500/30 bg-orange-950/10 flex flex-col items-center justify-center gap-6 min-h-[300px]"
              >
                <div className="relative w-20 h-20">
                  <motion.div 
                    className="absolute inset-0 border-4 border-orange-500/20 rounded-full"
                  />
                  <motion.div 
                    className="absolute inset-0 border-4 border-t-orange-500 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Brain className="w-8 h-8 text-orange-400 animate-pulse" />
                  </div>
                  
                  {/* Orbiting particles */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full"
                      animate={{
                        rotate: 360,
                        x: [20, 25, 20],
                        y: [20, 15, 20],
                      }}
                      transition={{
                        rotate: { duration: 2 + i, repeat: Infinity, ease: "linear" },
                        x: { duration: 1, repeat: Infinity, repeatType: "reverse" },
                      }}
                      style={{ transformOrigin: "0 0" }}
                    />
                  ))}
                </div>
                
                <div className="text-center space-y-2">
                  <motion.div 
                    key={analysisStatusIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-orange-300 font-mono text-xs uppercase tracking-widest h-4"
                  >
                    {analysisStatuses[analysisStatusIndex]}
                  </motion.div>
                  <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-orange-500"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 10, repeat: Infinity }}
                    />
                  </div>
                  <p className="text-[10px] text-white/30 font-mono uppercase tracking-tighter">Sintonizando frequências do plano superior</p>
                </div>
              </motion.div>
            ) : aiReport && (
              <motion.div
                key="report"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-panel p-5 border border-cyan-400/30 bg-cyan-950/20"
              >
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-2">
                     <Brain className="w-4 h-4 text-cyan-400" />
                     <h3 className="text-[10px] uppercase font-bold text-cyan-400 tracking-tighter">Relatório de Decodificação Avançada</h3>
                   </div>
                   <button onClick={() => setAiReport(null)} className="text-white/40 hover:text-white">&times;</button>
                </div>
                <div className="text-xs text-white/80 leading-relaxed font-sans max-h-60 overflow-y-auto pr-2 custom-scrollbar markdown-body">
                  <ReactMarkdown>{aiReport}</ReactMarkdown>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Info */}
      <footer className="mt-6 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-white/30 gap-4 pt-4 border-t border-white/10 z-20">
        <div className="flex gap-6">
          <span>TERMINAL: DOC_ANDRE_LUIZ_01</span>
          <span>SETOR: AUXÍLIO FRATERNAL</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_5px_#22d3ee]"></div>
          <span className="tracking-widest uppercase">Aguardando Input de Doutrinação</span>
        </div>
      </footer>
    </main>
  );
}
