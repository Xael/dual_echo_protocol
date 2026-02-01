
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { DICTIONARY, getIcon } from '../constants';
import { Language, HackingMode } from '../types';
import { AlertCircle, Terminal, Timer, Zap } from 'lucide-react';

interface HackingGameProps {
  difficulty: number;
  onSuccess: () => void;
  onFailure: () => void;
  language: Language;
  sanity: number;
  explorationBonus: boolean;
}

const HackingGame: React.FC<HackingGameProps> = ({ difficulty, onSuccess, onFailure, language, sanity, explorationBonus }) => {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const stages = useMemo<HackingMode[]>(() => {
    const list: HackingMode[] = ['MEMORY', 'KEYSTROKE', 'POINT_CLICK'];
    return list.sort(() => Math.random() - 0.5);
  }, []);

  const mode = stages[currentStageIndex];

  const [phase, setPhase] = useState<'sync' | 'preview' | 'input'>('sync');
  const [barPosition, setBarPosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [sequence, setSequence] = useState<string[]>([]);
  const [userSequence, setUserSequence] = useState<string[]>([]);
  const [timer, setTimer] = useState(0);
  const [inputTimer, setInputTimer] = useState(0);
  const [points, setPoints] = useState<{ id: number, x: number, y: number }[]>([]);
  const [currentPointIndex, setCurrentPointIndex] = useState(0);
  const [oscillationOffset, setOscillationOffset] = useState(0);

  const stepsCount = useMemo(() => {
    if (difficulty === 0) return 1;
    if (difficulty === 1) return 3;
    if (difficulty === 2) return 4;
    return 5;
  }, [difficulty]);

  const iconsPool = useMemo(() => ['Zap', 'Key', 'Database', 'Monitor'], []);
  const keysPool = useMemo(() => ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'], []);

  const requestRef = useRef<number | null>(null);

  const updateSync = useCallback(() => {
    if (phase !== 'sync') return;
    
    // Oscilação de velocidade conforme dificuldade
    const baseSpeed = 1.5 + (difficulty * 0.4);
    const oscillation = Math.sin(Date.now() / 300) * (difficulty * 0.5);
    const speed = baseSpeed + oscillation;

    setBarPosition(prev => {
      let next = prev + (direction * speed);
      if (next >= 100) { setDirection(-1); return 100; }
      if (next <= 0) { setDirection(1); return 0; }
      return next;
    });
    requestRef.current = requestAnimationFrame(updateSync);
  }, [direction, difficulty, phase]);

  useEffect(() => {
    if (phase === 'sync') requestRef.current = requestAnimationFrame(updateSync);
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  }, [updateSync, phase]);

  const startHacking = () => {
    let newSeq: string[] = [];
    if (mode === 'MEMORY') {
      newSeq = Array.from({ length: stepsCount }, () => iconsPool[Math.floor(Math.random() * iconsPool.length)]);
    } else if (mode === 'KEYSTROKE') {
      newSeq = Array.from({ length: stepsCount }, () => keysPool[Math.floor(Math.random() * keysPool.length)]);
    } else if (mode === 'POINT_CLICK') {
      const newPoints = Array.from({ length: stepsCount }, (_, i) => ({
        id: i + 1,
        x: 15 + Math.random() * 70,
        y: 15 + Math.random() * 70
      }));
      setPoints(newPoints);
    }
    
    setSequence(newSeq);
    setUserSequence([]);
    setCurrentPointIndex(0);
    setPhase('preview');
    setTimer(difficulty === 0 ? 5 : Math.max(2, 6 - difficulty));
  };

  useEffect(() => {
    if (phase === 'preview') {
      const interval = setInterval(() => {
        setTimer(t => {
          if (t <= 1) {
            clearInterval(interval);
            setPhase('input');
            const baseTime = Math.max(3, 12 - difficulty * 2);
            // Aplica bônus de exploração
            setInputTimer(explorationBonus ? baseTime + 5 : baseTime);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [phase, difficulty, explorationBonus]);

  useEffect(() => {
    if (phase === 'input') {
      const interval = setInterval(() => {
        setInputTimer(t => {
          if (t <= 0.1) {
            clearInterval(interval);
            onFailure();
            return 0;
          }
          return t - 0.1;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [phase, onFailure]);

  const nextStage = () => {
    if (currentStageIndex < stages.length - 1) {
      setCurrentStageIndex(prev => prev + 1);
      setPhase('sync');
    } else {
      onSuccess();
    }
  };

  useEffect(() => {
    if (phase !== 'input' || mode !== 'KEYSTROKE') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const keyMap: Record<string, string> = { 'ArrowUp': 'ArrowUp', 'ArrowDown': 'ArrowDown', 'ArrowLeft': 'ArrowLeft', 'ArrowRight': 'ArrowRight' };
      const pressed = keyMap[e.code];
      if (!pressed) return;
      const nextIndex = userSequence.length;
      if (sequence[nextIndex] === pressed) {
        const newSeq = [...userSequence, pressed];
        setUserSequence(newSeq);
        if (newSeq.length === sequence.length) nextStage();
      } else onFailure();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, mode, userSequence, sequence, onFailure]);

  const handlePointClick = (id: number) => {
    if (phase !== 'input' || mode !== 'POINT_CLICK') return;
    if (id === currentPointIndex + 1) {
      setCurrentPointIndex(id);
      if (id === stepsCount) nextStage();
    } else onFailure();
  };

  const handleMemoryClick = (icon: string) => {
    if (phase !== 'input' || mode !== 'MEMORY') return;
    const nextIndex = userSequence.length;
    if (sequence[nextIndex] === icon) {
      const newSeq = [...userSequence, icon];
      setUserSequence(newSeq);
      if (newSeq.length === sequence.length) nextStage();
    } else onFailure();
  };

  return (
    <div className={`fixed inset-0 bg-black/95 flex flex-col items-center justify-center z-[500] backdrop-blur-xl`}>
      <div className="w-full max-w-lg border-2 border-green-500 p-8 bg-black relative shadow-[0_0_80px_rgba(34,197,94,0.3)]">
        {explorationBonus && (
          <div className="absolute -top-6 right-0 bg-green-500 text-black text-[10px] font-black px-2 py-1 flex items-center gap-1 animate-pulse">
            <Zap size={10} fill="currentColor" /> {DICTIONARY[language].bonusTime}
          </div>
        )}
        <div className="absolute -top-12 left-0 flex gap-2">
           {stages.map((s, i) => (
             <div key={i} className={`h-2 w-8 transition-all ${currentStageIndex > i ? 'bg-green-500' : currentStageIndex === i ? 'bg-green-500 animate-pulse w-12' : 'bg-green-900'}`} />
           ))}
        </div>
        
        <header className="flex justify-between items-center mb-10 border-b border-green-900 pb-4">
          <Terminal size={16} />
          <h2 className="text-sm font-black tracking-[0.3em] crt-glow uppercase">
            {mode === 'MEMORY' ? DICTIONARY[language].hackingMemory : 
             mode === 'KEYSTROKE' ? DICTIONARY[language].hackingKeys : 
             DICTIONARY[language].hackingPoints}
          </h2>
          {phase === 'input' ? (
            <div className="flex items-center gap-1 text-red-500 font-bold animate-pulse">
                <Timer size={14} /> {inputTimer.toFixed(1)}s
            </div>
          ) : (
            <span className="text-[10px] opacity-40">STAGE_{currentStageIndex + 1}/3</span>
          )}
        </header>

        {phase === 'sync' && (
          <div className="flex flex-col gap-8">
            <div className="text-center text-[10px] text-green-500/60 font-bold uppercase mb-2">
              {DICTIONARY[language].hackingStep1}
            </div>
            <div className="w-full h-8 bg-gray-950 border border-green-900 overflow-hidden relative">
              <div className="absolute top-0 bottom-0 bg-green-500/30 w-[15%] shadow-[0_0_20px_rgba(34,197,94,0.3)]" style={{ left: '42.5%' }} />
              <div className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_white] z-20" style={{ left: `${barPosition}%` }} />
            </div>
            <button onClick={() => (barPosition > 42 && barPosition < 58) ? startHacking() : onFailure()} className="py-5 border-2 border-green-500 text-green-500 font-black uppercase hover:bg-green-500 hover:text-black transition-all tracking-[0.2em]">
              {DICTIONARY[language].sync}
            </button>
          </div>
        )}

        {phase === 'preview' && (
          <div className="text-center">
            <p className="text-[10px] font-bold text-green-500/50 mb-8 uppercase tracking-[0.5em] animate-pulse">ESTABELECENDO_PONTO_ANCORA</p>
            <div className="flex justify-center gap-4 min-h-[60px]">
              {mode === 'POINT_CLICK' ? (
                 <div className="text-2xl font-black text-green-500 tracking-tighter animate-pulse">{DICTIONARY[language].hackingStep2}</div>
              ) : (
                sequence.map((icon, i) => (
                  <div key={i} className="w-12 h-12 p-3 border-2 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.2)]">{getIcon(icon)}</div>
                ))
              )}
            </div>
            <div className="mt-12 text-5xl font-black text-red-500 tracking-tighter">{timer}s</div>
          </div>
        )}

        {phase === 'input' && (
          <div className="relative min-h-[300px] flex items-center justify-center">
            {mode === 'MEMORY' && (
              <div className="grid grid-cols-2 gap-4 w-full">
                {iconsPool.map(icon => (
                  <button key={icon} onClick={() => handleMemoryClick(icon)} className="p-8 border-2 border-green-900 hover:border-green-500 hover:bg-green-500/10 transition-all flex justify-center items-center group">
                    <div className="w-12 h-12 group-hover:scale-110 transition-transform">{getIcon(icon)}</div>
                  </button>
                ))}
              </div>
            )}

            {mode === 'KEYSTROKE' && (
              <div className="flex flex-col items-center gap-8 w-full">
                <div className="flex gap-3">
                  {sequence.map((_, i) => (
                    <div key={i} className={`w-10 h-10 border-2 transition-all duration-300 ${userSequence.length > i ? 'bg-green-500 border-green-500 shadow-[0_0_15px_#22c55e]' : 'border-green-900'}`} />
                  ))}
                </div>
                <div className="text-[10px] font-black text-green-500/30 animate-pulse uppercase tracking-[0.3em]">ENTRADA_DIRECIONAL_REQUERIDA</div>
                <div className="grid grid-cols-3 gap-3">
                   <div /> <div className="p-5 border border-green-900/30 text-green-900/50">{getIcon('ArrowUp')}</div> <div />
                   <div className="p-5 border border-green-900/30 text-green-900/50">{getIcon('ArrowLeft')}</div> <div className="p-5 border border-green-900/30 text-green-900/50">{getIcon('ArrowDown')}</div> <div className="p-5 border border-green-900/30 text-green-900/50">{getIcon('ArrowRight')}</div>
                </div>
              </div>
            )}

            {mode === 'POINT_CLICK' && (
              <div className="absolute inset-0 border border-green-900/20 bg-green-500/[0.02]">
                {points.map(p => (
                  <button key={p.id} onClick={() => handlePointClick(p.id)} className={`absolute w-14 h-14 rounded-full border-2 font-black transition-all transform -translate-x-1/2 -translate-y-1/2
                    ${currentPointIndex >= p.id ? 'bg-green-500 border-green-500 text-black scale-75 opacity-20' : 'border-green-500 text-green-500 hover:scale-110 hover:bg-green-500 hover:text-black shadow-[0_0_20px_rgba(34,197,94,0.4)]'}
                  `} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                    {p.id}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HackingGame;
