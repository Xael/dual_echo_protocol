
import React, { useState, useEffect, useRef } from 'react';
import { 
  Languages, ShieldAlert, Cpu, Radio, AlertTriangle, Terminal, Trophy, 
  ChevronLeft, Award, BatteryCharging, Mail, AlertCircle, Activity, 
  Volume2, VolumeX, Eye 
} from 'lucide-react';
import { SCENES, DICTIONARY, getIcon, ACHIEVEMENTS_DATA } from './constants';
import { GameState, Language } from './types';
import HackingGame from './components/HackingGame';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('pt-br');
  const [currentScene, setCurrentScene] = useState(0);
  const [sanity, setSanity] = useState(100);
  const [maskActive, setMaskActive] = useState(false);
  const [gameState, setGameState] = useState<GameState>('dialogue');
  const [dialogueText, setDialogueText] = useState("");
  const [isIntro, setIsIntro] = useState(true);
  const [titleGlitch, setTitleGlitch] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [unlockedAchievementIds, setUnlockedAchievementIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('echo_protocol_ach_ids');
    return saved ? JSON.parse(saved) : [];
  });
  const [toast, setToast] = useState<string | null>(null);
  const [pickup, setPickup] = useState<{ x: number, y: number } | null>(null);
  const [finalEndingText, setFinalEndingText] = useState("");
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [missionReports, setMissionReports] = useState<boolean[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [summaryText, setSummaryText] = useState("");
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<{ id: number, x: number, y: number }[]>([]);
  const [elementsFoundInScene, setElementsFoundInScene] = useState<string[]>([]);
  const [incidentTimestamp, setIncidentTimestamp] = useState("");

  const sanityIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rippleIdCounter = useRef(0);

  useEffect(() => {
    if (isIntro) {
      setDialogueText(DICTIONARY[language].intro || "Clique na mensagem.");
    }
  }, [language, isIntro]);

  useEffect(() => {
    if (!isIntro) return;
    const interval = setInterval(() => {
      setTitleGlitch(true);
      setTimeout(() => setTitleGlitch(false), 2000);
    }, 8000);
    return () => clearInterval(interval);
  }, [isIntro]);

  useEffect(() => {
    if (gameState === 'exploring' && !pickup) {
      const spawnTimer = setTimeout(() => {
        if (sanity < 100) {
          setPickup({ x: 20 + Math.random() * 60, y: 25 + Math.random() * 50 });
          setTimeout(() => setPickup(null), 12000);
        }
      }, 10000 + Math.random() * 10000);
      return () => clearTimeout(spawnTimer);
    }
  }, [gameState, pickup, sanity]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const toggleAudio = () => setIsAudioMuted(!isAudioMuted);

  const addRipple = (x: number, y: number) => {
    const id = rippleIdCounter.current++;
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 600);
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('echo_protocol_ach_ids', JSON.stringify(unlockedAchievementIds));
  }, [unlockedAchievementIds]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' && gameState === 'exploring') {
        e.preventDefault();
        setMaskActive(prev => !prev);
        addLog(maskActive ? ">> VISOR_OFFLINE" : ">> VISOR_AMBAR_ONLINE");
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gameState, maskActive]);

  const unlockAchievement = (id: string) => {
    if (!unlockedAchievementIds.includes(id)) {
      setUnlockedAchievementIds(prev => [...prev, id]);
      const ach = ACHIEVEMENTS_DATA.find(a => a.id === id);
      if (ach) {
        setToast(ach.name[language]);
        setTimeout(() => setToast(null), 4500);
      }
    }
  };

  useEffect(() => {
    if (gameState !== 'exploring') return;
    const centralInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        const msgs = [DICTIONARY[language].centralMsg1, DICTIONARY[language].centralMsg2, DICTIONARY[language].centralMsg3];
        const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
        addLog(`[${DICTIONARY[language].centralCommand}]: ${randomMsg}`);
      }
    }, 15000);
    return () => clearInterval(centralInterval);
  }, [gameState, language]);

  useEffect(() => {
    if (gameState !== 'exploring') {
      if (sanityIntervalRef.current) clearInterval(sanityIntervalRef.current);
      return;
    }
    sanityIntervalRef.current = setInterval(() => {
      setSanity(prev => {
        if (!maskActive) return prev;
        const drainAmount = currentScene >= 3 ? 0.35 : 0.15; 
        return Math.max(0, prev - drainAmount);
      });
    }, 100);
    return () => { if (sanityIntervalRef.current) clearInterval(sanityIntervalRef.current); };
  }, [maskActive, gameState, currentScene]);

  useEffect(() => {
    if (sanity <= 0) {
      unlockAchievement('game_over');
      setGameState('gameover');
      setTimeout(resetToTitle, 3000);
    }
  }, [sanity]);

  const resetToTitle = () => {
    setSanity(100);
    setCurrentScene(0);
    setLogs([]);
    setMissionReports([]);
    setElementsFoundInScene([]);
    setIsIntro(true);
    setGameState('dialogue');
    setBriefingOpen(false);
    setMaskActive(false);
    setPickup(null);
    setShowSummary(false);
    setIncidentTimestamp("");
  };

  const addLog = (text: string) => setLogs(prev => [...prev.slice(-15), text]);

  const onHackingSuccess = () => {
    if (currentScene === 0) goToNextScene();
    else if (currentScene < SCENES.length - 1) setGameState('mission_report');
    else setGameState('final_choice');
  };

  const goToNextScene = () => {
    const nextIdx = currentScene + 1;
    setGameState('loading');
    addLog(`>> DESCONECTANDO_SETOR_${currentScene}`);
    
    setTimeout(() => {
      setGameState('dialogue');
      setDialogueText(DICTIONARY[language].scenes[nextIdx].text);
      setCurrentScene(nextIdx);
      setMaskActive(false);
      setPickup(null);
      setElementsFoundInScene([]);
      addLog(`>> ACESSANDO_SETOR: ${SCENES[nextIdx].title}`);
    }, 2500);
  };

  const handleElementClick = (el: any, e: React.MouseEvent) => {
    addRipple(e.clientX, e.clientY);
    if (el.hiddenUnlessMask && !maskActive) return;
    if (!elementsFoundInScene.includes(el.id)) setElementsFoundInScene(prev => [...prev, el.id]);
    addLog(`>> SCAN: ${maskActive ? el.maskDescription[language] : el.description[language]}`); 
    if (maskActive && el.isClue) setGameState('hacking'); 
  };

  const handleReportChoice = (reported: boolean) => {
    setMissionReports(prev => [...prev, reported]);
    addLog(reported ? ">> STATUS: DADOS_ENVIADOS" : ">> STATUS: DADOS_LOCALIZADOS");
    if (currentScene === 1) {
      unlockAchievement('m1_complete');
      if (reported) {
        setSummaryText(DICTIONARY[language].reportSummaryM1);
        setShowSummary(true);
      } else triggerNewBriefing();
    } else if (currentScene === 2) {
      unlockAchievement('m2_complete');
      if (reported) {
        setSummaryText(DICTIONARY[language].reportSummaryM2);
        setShowSummary(true);
      } else triggerNewBriefing();
    } else goToNextScene();
  };

  const triggerNewBriefing = () => {
    setShowSummary(false);
    setBriefingOpen(false);
    setGameState('briefing');
    setIsIntro(true);
  };

  const handleFinalChoice = (choice: 'report' | 'confront') => {
    setGameState('ending');
    setFinalEndingText(choice === 'report' ? DICTIONARY[language].endingReportEmail : DICTIONARY[language].endingConfrontEmail);
    if (choice === 'report' && [...missionReports, true].every(v => v)) unlockAchievement('ending_loyal');
    else unlockAchievement('ending_awakened');
  };

  const startBriefing = () => {
    setBriefingOpen(true);
    addLog(">> DECRYPT_START");
    // Generate a static timestamp for the incident report
    const now = new Date();
    const formatted = now.toLocaleString(language === 'pt-br' ? 'pt-BR' : 'en-US', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    setIncidentTimestamp(formatted);
  };

  if (gameState === 'loading') {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center p-8 z-[1000] bg-black">
        <div className="text-green-500 font-bold tracking-[0.4em] mb-8 animate-pulse text-xl">{DICTIONARY[language].loadingText}</div>
        <div className="w-64 h-1 bg-green-950 border border-green-900 relative">
          <div className="h-full bg-green-500 loading-bar-inner"></div>
        </div>
      </div>
    );
  }

  if (gameState === 'achievements') {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center p-12 z-[600] overflow-y-auto">
        <header className="w-full max-w-2xl flex justify-between mb-12 border-b border-green-900 pb-4">
          <button onClick={() => setGameState(isIntro ? 'dialogue' : 'exploring')} className="flex items-center gap-2 text-green-500 hover:text-green-300 transition-colors uppercase font-bold text-xs"><ChevronLeft /> {DICTIONARY[language].back}</button>
          <h2 className="text-2xl font-bold uppercase tracking-[0.3em] crt-glow">{DICTIONARY[language].achievements}</h2>
        </header>
        <div className="w-full max-w-2xl grid gap-6 pb-12">
          {ACHIEVEMENTS_DATA.map(a => {
            const isUnlocked = unlockedAchievementIds.includes(a.id);
            return (
              <div key={a.id} className={`p-6 border-2 transition-all ${isUnlocked ? 'border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.1)]' : 'border-green-900/20 opacity-40 grayscale'}`}>
                <div className="flex items-center gap-8">
                  <div className={`${isUnlocked ? 'text-green-400' : 'text-green-900'}`}><Award size={64} /></div>
                  <div className="flex-1">
                    <h3 className="font-bold uppercase text-lg tracking-widest mb-1">{a.name[language]}</h3>
                    <p className="text-[10px] font-mono opacity-80 uppercase leading-relaxed">{a.description[language]}</p>
                  </div>
                  {isUnlocked && <Trophy className="text-green-500 w-6 h-6 animate-pulse" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (isIntro) {
    if (gameState === 'briefing') {
      return (
        <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-8 z-50">
          {!briefingOpen ? (
            <div className="group cursor-pointer flex flex-col items-center" onClick={startBriefing}>
              <Mail className="w-24 h-24 text-green-500 animate-bounce group-hover:text-green-300 transition-colors" />
              <p className="mt-8 text-green-500 font-bold tracking-[0.3em] crt-glow animate-pulse uppercase">{DICTIONARY[language].newMessage}</p>
            </div>
          ) : (
            <div className="max-w-2xl w-full border-2 border-green-500 bg-black p-10 shadow-[0_0_50px_rgba(34,197,94,0.1)] relative">
              <h2 className="text-2xl font-bold tracking-widest uppercase mb-6 flex items-center gap-3"><ShieldAlert className="text-red-500"/> {DICTIONARY[language].briefingTitle}</h2>
              <p className="font-mono text-sm leading-relaxed mb-10 text-green-400">{DICTIONARY[language].briefingM1(incidentTimestamp)}</p>
              <button onClick={() => { 
                setIsIntro(false); 
                if (currentScene === 0) {
                  setGameState('dialogue'); 
                  setDialogueText(DICTIONARY[language].scenes[0].text); 
                } else goToNextScene();
              }} className="w-full py-5 border-2 border-green-500 hover:bg-green-500/20 text-green-500 font-bold tracking-widest uppercase transition-all">
                {DICTIONARY[language].confirmBriefing}
              </button>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className={`fixed inset-0 bg-black flex flex-col items-center justify-center p-8 text-center ${titleGlitch ? 'glitch-heavy' : ''}`}>
        <div className="absolute top-8 right-8 flex gap-6 items-center">
            <button onClick={toggleAudio} className="text-green-700 hover:text-green-500 transition-colors flex items-center gap-2 font-bold uppercase text-[10px]">
                {isAudioMuted ? <><VolumeX size={18} /> {DICTIONARY[language].audioOff}</> : <><Volume2 size={18} /> {DICTIONARY[language].audioOn}</>}
            </button>
            <button onClick={() => setLanguage(l => l === 'pt-br' ? 'en-us' : 'pt-br')} className="text-[10px] text-green-700 hover:text-green-500 font-bold uppercase flex items-center gap-2">
              <Languages size={16} /> {language}
            </button>
        </div>
        
        <Activity className="w-24 h-24 text-green-500 mb-8 animate-pulse crt-glow" />
        <h1 className="text-5xl font-bold tracking-[0.4em] mb-4 crt-glow">DUAL_ECHO_PROTOCOL</h1>
        <div className="flex flex-col gap-4 w-full max-w-xs mt-8">
          <button onClick={() => setGameState('briefing')} className="py-5 border-2 border-green-500 hover:bg-green-500/20 text-xl font-bold tracking-widest uppercase transition-all">
            {DICTIONARY[language].start}
          </button>
          <button onClick={() => setGameState('achievements')} className="py-3 border border-green-900 text-xs font-bold tracking-widest flex items-center justify-center gap-2 hover:bg-green-900/20 transition-all uppercase">
            <Trophy size={16} /> {DICTIONARY[language].achievements}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-screen w-screen overflow-hidden flex flex-col transition-all duration-1000 scene-bg-${currentScene} ${maskActive ? 'mask-active-filter' : ''} ${sanity < 25 ? 'glitch-heavy' : ''} ${sanity < 35 ? 'low-sanity-visuals' : ''}`}>
      {ripples.map(r => (
        <div key={r.id} className="ripple-effect" style={{ left: r.x, top: r.y }} />
      ))}

      {showSummary && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-8 z-[600] backdrop-blur-md">
          <div className="max-w-xl border-2 border-green-500 p-10 bg-black text-center shadow-[0_0_100px_rgba(34,197,94,0.2)]">
             <Radio className="w-12 h-12 text-green-500 mx-auto mb-6 animate-pulse" />
             <p className="text-lg font-mono text-green-400 leading-relaxed mb-10 uppercase">{summaryText}</p>
             <button onClick={() => triggerNewBriefing()} className="w-full py-6 border-2 border-green-500 hover:bg-green-500 hover:text-black font-black tracking-widest uppercase transition-all">RETORNAR_AO_TERMINAL</button>
          </div>
        </div>
      )}
      
      <header className="p-4 border-b border-green-900/30 flex justify-between items-center z-30 bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className={`w-3 h-3 rounded-full ${sanity < 30 ? 'bg-red-500 animate-ping' : 'bg-green-500 shadow-[0_0_10px_#22c55e]'}`} />
          <span className="text-xs font-bold tracking-widest uppercase">{DICTIONARY[language].sanity}</span>
          <div className="w-64 h-2 bg-gray-950 border border-green-900">
            <div className={`h-full transition-all duration-500 ${sanity > 50 ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} style={{ width: `${sanity}%` }} />
          </div>
          <span className="text-[10px] font-mono text-green-500/50">{Math.ceil(sanity)}%</span>
        </div>
        <div className="flex items-center gap-6">
            <button onClick={toggleAudio} className="text-green-500 hover:text-green-300 transition-colors">
                {isAudioMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <span className="text-[10px] font-mono opacity-60 font-bold uppercase tracking-widest">SECTOR: {SCENES[currentScene].title}</span>
        </div>
      </header>

      <main className="flex-1 relative z-10">
        <aside className="absolute left-6 top-10 bottom-10 w-64 bg-black/40 border-l border-green-900/20 p-4 hidden lg:flex flex-col pointer-events-none backdrop-blur-sm">
          <div className="text-[10px] font-bold text-green-700 mb-4 flex items-center gap-2 uppercase"><Terminal size={12}/> {DICTIONARY[language].terminalLabel}</div>
          <div className="flex-1 overflow-hidden space-y-2 font-mono text-[9px]">
            {logs.map((l, i) => (
              <div key={i} className={`${i === logs.length - 1 ? 'opacity-100 crt-glow text-green-400' : 'opacity-20'}`}>{l}</div>
            ))}
            <div ref={logEndRef} />
          </div>
        </aside>

        {gameState === 'exploring' && (
          <div className="absolute inset-0">
            {maskActive && (
              <div className="scanner-hud w-40 h-40 border-l border-t border-amber-500/40" style={{ left: mousePos.x - 80, top: mousePos.y - 80 }}>
                <div className="absolute top-0 right-0 w-4 h-4 border-r border-t border-amber-500/40" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-l border-b border-amber-500/40" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-amber-500/40" />
              </div>
            )}
            {pickup && (
              <div onClick={(e) => { setSanity(s => Math.min(100, s + 60)); setPickup(null); addLog(">> RECARGA_NEURAL_OK"); }} className="absolute cursor-pointer pickup-item text-green-400 p-6 z-50 flex flex-col items-center" style={{ left: `${pickup.x}%`, top: `${pickup.y}%` }}>
                <BatteryCharging size={64} className="drop-shadow-[0_0_20px_#22c55e]" />
              </div>
            )}
            {SCENES[currentScene].elements.map(el => {
              const isLoreOnly = el.isLore && !el.isClue;
              const isHidden = el.hiddenUnlessMask && !maskActive;
              if (isHidden) return null;

              return (
                <div key={el.id} onClick={(e) => handleElementClick(el, e)} className="absolute cursor-pointer" style={{ left: `${el.position.x}%`, top: `${el.position.y}%`, transform: 'translate(-50%, -50%)' }}>
                  <div className={`w-24 h-24 p-5 rounded-full border border-green-500/10 hover:border-green-500/40 transition-all flex items-center justify-center
                    ${maskActive && el.isClue ? 'text-amber-500 scale-125 border-amber-500 drop-shadow-[0_0_20px_rgba(255,191,0,0.6)]' : 'text-green-500/60 hover:text-green-400'}
                    ${isLoreOnly ? 'border-dashed border-blue-500/20 text-blue-500/40' : ''}
                  `}>
                    {getIcon(el.icon)}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {gameState === 'dialogue' && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-8 z-40 backdrop-blur-md">
            <div className="max-w-xl border-2 border-green-500 p-10 bg-black text-center shadow-[0_0_100px_rgba(34,197,94,0.15)]">
              <Radio className="w-12 h-12 text-green-500 mx-auto mb-6 animate-pulse" />
              <p className="text-xl font-bold crt-glow leading-relaxed mb-10 uppercase tracking-tight">{dialogueText}</p>
              <button onClick={() => setGameState('exploring')} className="w-full py-6 border-2 border-green-500 hover:bg-green-500 hover:text-black font-black tracking-widest uppercase transition-all">CONECTAR_VISOR</button>
            </div>
          </div>
        )}

        {gameState === 'hacking' && (
          <HackingGame 
            difficulty={currentScene} 
            language={language} 
            sanity={sanity} 
            explorationBonus={elementsFoundInScene.length >= SCENES[currentScene].elements.filter(e => !e.isClue).length}
            onSuccess={onHackingSuccess} 
            onFailure={() => { setSanity(s => Math.max(0, s - 20)); setGameState('exploring'); addLog(">> ERRO_PROTOCOLO_ABORTADO"); }} 
          />
        )}

        {gameState === 'mission_report' && (
          <div className="absolute inset-0 bg-black/95 flex items-center justify-center p-8 z-50">
            <div className="max-w-md w-full border-2 border-green-500 p-12 bg-black text-center">
              <h2 className="text-3xl font-black mb-6 tracking-widest uppercase">{DICTIONARY[language].reportTitle}</h2>
              <div className="grid gap-6">
                <button onClick={() => handleReportChoice(true)} className="py-5 border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-black uppercase tracking-widest transition-all">{DICTIONARY[language].reportAction}</button>
                <button onClick={() => handleReportChoice(false)} className="py-5 border-2 border-red-900 text-red-900 hover:bg-red-900/20 font-black uppercase tracking-widest transition-all">{DICTIONARY[language].concealAction}</button>
              </div>
            </div>
          </div>
        )}

        {gameState === 'final_choice' && (
          <div className="absolute inset-0 bg-black/95 flex items-center justify-center p-8 z-50">
            <div className="max-w-xl border-2 border-red-600 p-12 bg-black text-center shadow-[0_0_100px_rgba(239,68,68,0.3)]">
              <AlertCircle size={64} className="text-red-600 mx-auto mb-6 animate-ping" />
              <h2 className="text-3xl font-black text-red-600 mb-6 uppercase tracking-tighter">{DICTIONARY[language].finalChoiceTitle}</h2>
              <div className="grid grid-cols-2 gap-6">
                <button onClick={() => handleFinalChoice('report')} className="py-5 border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-black uppercase tracking-widest text-[10px] transition-all">{DICTIONARY[language].choiceReport}</button>
                <button onClick={() => handleFinalChoice('confront')} className="py-5 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-black font-black uppercase tracking-widest text-[10px] transition-all">{DICTIONARY[language].choiceConfront}</button>
              </div>
            </div>
          </div>
        )}

        {gameState === 'ending' && (
          <div className="absolute inset-0 bg-black flex flex-col items-center justify-center p-12 text-center z-[800]">
            <div className="max-w-3xl w-full border-4 border-green-500 p-12 bg-black relative shadow-[0_0_150px_rgba(34,197,94,0.4)]">
               <p className="text-2xl font-black text-green-500 mb-16 tracking-widest crt-glow leading-tight uppercase">{finalEndingText}</p>
               <button onClick={() => resetToTitle()} className="px-16 py-6 border-4 border-green-500 text-green-500 font-black hover:bg-green-500 hover:text-black transition-all tracking-[0.6em] uppercase">TERMINAR_PROTOCOLO</button>
            </div>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-red-950/20 backdrop-blur-xl flex flex-col items-center justify-center z-[900]">
            <AlertTriangle size={120} className="text-red-600 mb-8 animate-bounce" />
            <h2 className="text-5xl font-black text-red-600 tracking-[0.5em] glitch-heavy uppercase text-center">{DICTIONARY[language].reset}</h2>
          </div>
        )}
      </main>

      <footer className="p-8 border-t border-green-900/20 bg-black/95 z-30 flex flex-col items-center gap-4">
        {gameState === 'exploring' && (
          <button onClick={() => setMaskActive(!maskActive)} className={`w-full max-w-md py-6 border-2 transition-all font-black tracking-[0.5em] uppercase text-sm ${maskActive ? 'border-amber-500 text-amber-500 bg-amber-500/10 shadow-[0_0_30px_rgba(255,191,0,0.3)]' : 'border-green-800 text-green-900 hover:border-green-500 hover:text-green-500 shadow-xl'}`}>
            <Cpu className={`inline mr-4 ${maskActive ? 'animate-spin' : ''}`} /> {maskActive ? 'VISOR_ONLINE' : DICTIONARY[language].maskLabel}
          </button>
        )}
      </footer>
    </div>
  );
};

export default App;
