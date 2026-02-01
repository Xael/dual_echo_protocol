
import React from 'react';
import { 
  Trash2, Key, Monitor, DoorClosed, Ghost, Zap, Trophy, Database, Eye, 
  BatteryCharging, HelpCircle, Mail, MessageSquare, AlertCircle, ShieldAlert, 
  Radio, Activity, ChevronLeft, Award, Box, Wind, Coffee, Smartphone, Power, 
  Info, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Footprints, FileText, 
  Camera, CameraOff, UserPlus, Pill, Image as ImageIcon, Volume2, VolumeX, 
  EyeOff, Hash, AlertTriangle, Terminal, Timer
} from 'lucide-react';
import { Scene, Language, Achievement } from './types';

export const ACHIEVEMENTS_DATA: Achievement[] = [
  { id: 'm1_complete', name: { 'pt-br': 'Investigador Júnior', 'en-us': 'Junior Investigator' }, description: { 'pt-br': 'Concluiu a primeira missão no Setor 8.', 'en-us': 'Completed the first mission in Sector 8.' }, unlocked: false },
  { id: 'm2_complete', name: { 'pt-br': 'Agente de Campo', 'en-us': 'Field Agent' }, description: { 'pt-br': 'Concluiu a segunda missão no Setor 5.', 'en-us': 'Completed the second mission in Sector 5.' }, unlocked: false },
  { id: 'ending_loyal', name: { 'pt-br': 'Peça na Engrenagem', 'en-us': 'Cog in the Machine' }, description: { 'pt-br': 'Manteve-se leal ao protocolo até o fim.', 'en-us': 'Stayed loyal to the protocol until the end.' }, unlocked: false },
  { id: 'ending_awakened', name: { 'pt-br': 'Despertar', 'en-us': 'Awakening' }, description: { 'pt-br': 'Aceitou sua verdadeira natureza.', 'en-us': 'Accepted your true nature.' }, unlocked: false },
  { id: 'game_over', name: { 'pt-br': 'Mente Colapsada', 'en-us': 'Collapsed Mind' }, description: { 'pt-br': 'Sua sanidade atingiu o zero absoluto.', 'en-us': 'Your sanity reached absolute zero.' }, unlocked: false }
];

export const DICTIONARY: Record<Language, any> = {
  'pt-br': {
    title: "DUAL_ECHO_PROTOCOL",
    start: "CONECTAR_AGORA",
    achievements: "CONQUISTAS",
    back: "VOLTAR",
    maskLabel: "VISOR_ECHO",
    sanity: "INTEGRIDADE_NEURAL",
    reset: "FALHA_CRÍTICA_REBOOT",
    sync: "SINCRONIZAR",
    hacking: "PROTOCOLO_DE_INTRUSÃO",
    hackingMemory: "MODO: MEMÓRIA_VISUAL",
    hackingKeys: "MODO: BYPASS_TECLADO",
    hackingPoints: "MODO: CALIBRAÇÃO_NEURAL",
    hackingStep1: "SINCRONIA_NEURAL",
    hackingStep2: "EXECUTE A SEQUÊNCIA",
    terminalLabel: "LOG_DE_SISTEMA",
    emptyLog: "AGUARDANDO_SCAN...",
    unlocked: "NOVO_REGISTRO!",
    newMessage: "UMA NOVA MENSAGEM CHEGOU",
    briefingTitle: "ORDENS_DE_MISSÃO",
    briefingM1: (timestamp: string) => `Incidente registrado em ${timestamp}. Sua missão: Rastrear anomalias no Setor 8 (Beco). Tecla [ESPAÇO] alterna o visor. ATENÇÃO: O uso do visor ECHO consome sua integridade neural rapidamente. Use-o com cautela. Você poderá encontrar células de recarga (ícone de bateria) no ambiente para evitar o colapso. IMPORTANTE: NÃO interaja com a anomalia caso a encontre, apenas a reporte.`,
    briefingM2: (timestamp: string, reported: boolean) => reported 
      ? `Novas ordens: Suas evidências do beco foram validadas. As pegadas levaram a um prédio abandonado no Setor 5. Missão Nível MÉDIO: Entre na subestação e procure provas de que a anomalia ainda está lá. Monitore sua sanidade.`
      : `Novas ordens: Apesar de nenhuma evidência ter sido reportada no beco, detectamos interferência no Setor 5. Missão Nível MÉDIO: Investigue a subestação. Gerencie sua integridade neural ou o sistema irá reiniciar.`,
    briefingM3: (timestamp: string, reportedCount: number) => `ALERTA CRÍTICO: O rastro é inegável. A anomalia foi localizada no Apartamento 302. Missão Nível ALTO: Encontre a origem definitiva do sinal. Não deixe sua sanidade cair. ${reportedCount >= 2 ? "Sua lealdade foi notada." : "Estamos monitorando sua hesitação."}`,
    reportSummaryM1: "Você reportou que encontrou no beco o rastro de uma anomalia. A princípio parecia ser algo simples demais para reportar: uma simples pegada que não parecia nada suspeita, mas que agora abre uma trilha real.",
    reportSummaryM2: "O terminal na subestação confirmou: a anomalia não é apenas um erro de sistema, é uma assinatura neural ativa. O sinal está subindo para os andares residenciais.",
    confirmBriefing: "INICIAR PROTOCOLO",
    reportTitle: "MISSÃO CONCLUÍDA",
    reportDesc: "Deseja reportar os dados coletados?",
    reportAction: "REPORTAR SUCESSO",
    concealAction: "OCULTAR DADOS",
    finalChoiceTitle: "CONFRONTO FINAL",
    finalChoiceDesc: "A anomalia está encurralada. O que você vê no espelho?",
    choiceReport: "RELATAR LOCALIZAÇÃO",
    choiceConfront: "QUEBRAR PROTOCOLO",
    endingReportEmail: "Parabéns, você finalmente localizou a anomalia e agradecemos o seu serviço. Permaneça na sua localização atual e nossos agentes irão neutralizá-lo imediatamente. Adeus, Anomalia.",
    endingConfrontEmail: "Apesar de ter se rebelado e fugido, ainda iremos encontrá-lo e eliminaremos a anomalia que você é. Você pode ter fingido estar do nosso lado, mas a sua máscara caiu. Você era um agente duplo e pensou que não iríamos descobrir?",
    recharge: "SISTEMA_RECARREGADO!",
    audioOn: "ÁUDIO_ON",
    audioOff: "ÁUDIO_OFF",
    loadingText: "CARREGANDO DADOS NEURAIS...",
    centralCommand: "CENTRAL_DE_COMANDO",
    centralMsg1: "Agente, mantenha o protocolo. Ignore as discrepâncias visuais.",
    centralMsg2: "Detectamos aumento de dopamina. Re-calibre seus filtros imediatamente.",
    centralMsg3: "O sinal da anomalia é idêntico ao seu. Isso é um erro. Prossiga.",
    bonusTime: "BÔNUS DE EXPLORAÇÃO ATIVADO: +5s",
    scenes: [
      { id: 0, text: "Sala de Calibração. Use o visor para encontrar o circuito de saída." },
      { id: 1, text: "Setor 8: Beco. Nível de Ameaça: BAIXO. Procure pelas pegadas e pistas físicas." },
      { id: 2, text: "Setor 5: Subestação. Nível de Ameaça: MÉDIO. O prédio está instável." },
      { id: 3, text: "Apartamento 302. Nível de Ameaça: ALTO. O epicentro da anomalia." },
      { id: 4, text: "Ponto Zero. O espelho aguarda." }
    ]
  },
  'en-us': {
    title: "DUAL_ECHO_PROTOCOL",
    start: "CONNECT_NOW",
    achievements: "ACHIEVEMENTS",
    back: "BACK",
    maskLabel: "ECHO_VISOR",
    sanity: "NEURAL_INTEGRITY",
    reset: "CRITICAL_FAILURE_REBOOT",
    sync: "SYNC",
    hacking: "INTRUSION_PROTOCOL",
    hackingMemory: "MODE: VISUAL_MEMORY",
    hackingKeys: "MODE: KEYBOARD_BYPASS",
    hackingPoints: "MODE: NEURAL_CALIBRATION",
    hackingStep1: "NEURAL_SYNC",
    hackingStep2: "EXECUTE SEQUENCE",
    terminalLabel: "SYSTEM_LOG",
    emptyLog: "AWAITING_SCAN...",
    unlocked: "NEW LOG!",
    intro: "Click message icon to receive orders.",
    newMessage: "A NEW MESSAGE HAS ARRIVED",
    briefingTitle: "MISSION_ORDERS",
    briefingM1: (timestamp: string) => `Incident logged at ${timestamp}. Mission: Track anomalies in Sector 8 (Alley). [SPACE] toggles visor. WARNING: ECHO visor usage drains neural integrity rapidly. Use it wisely. Look for recharge cells (battery icon) in the field to avoid collapse. IMPORTANT: DO NOT interact with the anomaly if found, just report it.`,
    briefingM2: (timestamp: string, reported: boolean) => reported 
      ? `New orders: Your alley evidence was validated. Sector 5 level MEDIUM: Enter the substation and find proof the anomaly is still there. Monitor your integrity.`
      : `New orders: Though no evidence was reported, we detected interference in Sector 5. Investigate the substation. Manage your neural state or system will reboot.`,
    briefingM3: (timestamp: string, reportedCount: number) => `CRITICAL ALERT: Trace is undeniable. Anomaly located in Apartment 302. Final phase. Don't let your integrity fail now.`,
    reportSummaryM1: "You reported finding an anomaly's trace in the alley. At first, it seemed too simple to report: a single footprint that didn't look suspicious, but now opens a real trail.",
    reportSummaryM2: "The substation terminal confirmed: the anomaly isn't just a system error; it's an active neural signature. The signal is climbing to the residential floors.",
    confirmBriefing: "START PROTOCOL",
    reportTitle: "MISSION COMPLETE",
    reportDesc: "Report collected data?",
    reportAction: "REPORT SUCCESS",
    concealAction: "CONCEAL DATA",
    finalChoiceTitle: "FINAL CONFRONTATION",
    finalChoiceDesc: "Anomaly cornered. What do you see in the mirror?",
    choiceReport: "REPORT LOCATION",
    choiceConfront: "BREAK PROTOCOL",
    endingReportEmail: "Congratulations, you have finally located the anomaly and we thank you for your service. Remain at your current location and our agents will neutralize you immediately. Goodbye, Anomaly.",
    endingConfrontEmail: "Despite having rebelled and fled, we will still find you and eliminate the anomaly that you are. You may have pretended to be on our side, but your mask has fallen. You were a double agent and thought we wouldn't find out?",
    recharge: "SYSTEM_RECHARGED!",
    audioOn: "AUDIO_ON",
    audioOff: "AUDIO_OFF",
    loadingText: "LOADING NEURAL DATA...",
    centralCommand: "CENTRAL_COMMAND",
    centralMsg1: "Agent, maintain protocol. Ignore visual discrepancies.",
    centralMsg2: "Dopamine increase detected. Re-calibrate filters immediately.",
    centralMsg3: "Anomaly signal is identical to yours. This is an error. Proceed.",
    bonusTime: "EXPLORATION BONUS ACTIVE: +5s",
    scenes: [
      { id: 0, text: "Calibration Room. Use visor to find the exit circuit." },
      { id: 1, text: "Sector 8: Alley. Threat: LOW. Look for footprints and physical clues." },
      { id: 2, text: "Sector 5: Substation. Threat: MEDIUM. Building is unstable." },
      { id: 3, text: "Apartment 302. Threat: HIGH. Anomaly epicenter." },
      { id: 4, text: "Point Zero. The mirror awaits." }
    ]
  }
};

export const SCENES: Scene[] = [
  {
    id: 0,
    title: "Calibration",
    elements: [
      { id: 'deco0a', name: 'Info', icon: 'Info', position: { x: 20, y: 30 }, isClue: false, description: { 'pt-br': "Painel informativo. 'Bem-vindo, Agente'.", 'en-us': "Info panel. 'Welcome, Agent'." }, maskDescription: { 'pt-br': "Erro de sistema: Agente não registrado.", 'en-us': "System error: Agent not registered." } },
      { id: 'e0', name: 'Exit', icon: 'DoorClosed', position: { x: 50, y: 50 }, isClue: true, description: { 'pt-br': "Porta selada.", 'en-us': "Sealed door." }, maskDescription: { 'pt-br': "Frequência de bypass detectada.", 'en-us': "Bypass frequency detected." } }
    ]
  },
  {
    id: 1,
    title: "Sector_8_Alley",
    elements: [
      { id: 'clue1_feet', name: 'Footprints', icon: 'Footprints', position: { x: 45, y: 75 }, isClue: false, description: { 'pt-br': "Pegadas no chão enlameado. Parecem humanas.", 'en-us': "Footprints in the muddy floor. They look human." }, maskDescription: { 'pt-br': "ANOMALIA DETECTADA: Vetor de movimento sentido Norte. Pegada não condiz com cidadãos registrados.", 'en-us': "ANOMALY DETECTED: North movement vector. Print doesn't match registered citizens." } },
      { id: 'deco1_poster', name: 'Poster', icon: 'FileText', position: { x: 20, y: 40 }, isClue: false, description: { 'pt-br': "Cartaz de desaparecido: 'Você viu este homem?'", 'en-us': "Missing person poster: 'Have you seen this man?'" }, maskDescription: { 'pt-br': "A foto no cartaz foi alterada digitalmente. O rosto original é o seu.", 'en-us': "The photo on the poster was digitally altered. The original face is yours." } },
      { id: 'lore1_trash', name: 'Trash', icon: 'Trash2', position: { x: 80, y: 80 }, isClue: false, isLore: true, description: { 'pt-br': "Lixo acumulado.", 'en-us': "Piled trash." }, maskDescription: { 'pt-br': "Recibos de uma farmácia neural. Alguém está comprando bloqueadores de memória.", 'en-us': "Neural pharmacy receipts. Someone is buying memory blockers." } },
      { id: 'hidden1_blood', name: 'Blood', icon: 'AlertTriangle', position: { x: 60, y: 50 }, isClue: false, isLore: true, hiddenUnlessMask: true, description: { 'pt-br': "", 'en-us': "" }, maskDescription: { 'pt-br': "Rastros de sangue sintético. Você foi ferido aqui antes?", 'en-us': "Synthetic blood trails. Were you injured here before?" } },
      { id: 'clue1', name: 'Card', icon: 'Key', position: { x: 30, y: 70 }, isClue: true, description: { 'pt-br': "Cartão sujo.", 'en-us': "Dirty card." }, maskDescription: { 'pt-br': "Acesso ao Setor 5 gravado.", 'en-us': "Sector 5 access encoded." } }
    ]
  },
  {
    id: 2,
    title: "Sector_5_Substation",
    elements: [
      { id: 'deco2_bio', name: 'Biohack', icon: 'Zap', position: { x: 80, y: 60 }, isClue: false, description: { 'pt-br': "Esquemas técnicos de bio-hacking jogados no chão.", 'en-us': "Bio-hacking technical schemes thrown on the floor." }, maskDescription: { 'pt-br': "Projeto: ECHO. Objetivo: Substituição de consciência.", 'en-us': "Project: ECHO. Objective: Consciousness replacement." } },
      { id: 'lore2_coffee', name: 'Coffee', icon: 'Coffee', position: { x: 25, y: 40 }, isClue: false, isLore: true, description: { 'pt-br': "Uma caneca de café fria.", 'en-us': "A cold coffee mug." }, maskDescription: { 'pt-br': "Café feito há 24 horas. Exatamente quando sua última calibração falhou.", 'en-us': "Coffee made 24 hours ago. Exactly when your last calibration failed." } },
      { id: 'hidden2_wires', name: 'Wires', icon: 'Zap', position: { x: 40, y: 80 }, isClue: false, isLore: true, hiddenUnlessMask: true, description: { 'pt-br': "", 'en-us': "" }, maskDescription: { 'pt-br': "Fios de energia levando a um compartimento secreto no teto.", 'en-us': "Power wires leading to a secret ceiling compartment." } },
      { id: 'clue2', name: 'Server', icon: 'Database', position: { x: 60, y: 40 }, isClue: true, description: { 'pt-br': "Servidor central offline.", 'en-us': "Central server offline." }, maskDescription: { 'pt-br': "Assinatura neural idêntica à sua detectada.", 'en-us': "Neural signature identical to yours detected." } }
    ]
  },
  {
    id: 3,
    title: "Apartment_302",
    elements: [
      { id: 'deco3_photo', name: 'Photo', icon: 'ImageIcon', position: { x: 70, y: 30 }, isClue: false, description: { 'pt-br': "Uma foto rasgada de uma família.", 'en-us': "A torn family photo." }, maskDescription: { 'pt-br': "O rosto do pai foi removido cirurgicamente da imagem física.", 'en-us': "The father's face was surgically removed from the physical image." } },
      { id: 'lore3_mirror', name: 'Mirror Lore', icon: 'Eye', position: { x: 10, y: 50 }, isClue: false, isLore: true, description: { 'pt-br': "Um espelho trincado.", 'en-us': "A cracked mirror." }, maskDescription: { 'pt-br': "Você evitou seu reflexo por 12 dias consecutivos.", 'en-us': "You avoided your reflection for 12 consecutive days." } },
      { id: 'clue3', name: 'Log', icon: 'Monitor', position: { x: 50, y: 40 }, isClue: true, description: { 'pt-br': "Terminal aberto.", 'en-us': "Terminal open." }, maskDescription: { 'pt-br': "Você esteve aqui ontem. Você é o morador deste quarto.", 'en-us': "You were here yesterday. You are the resident of this room." } }
    ]
  },
  {
    id: 4,
    title: "Point_Zero",
    elements: [
      { id: 'clue_final', name: 'Mirror', icon: 'Ghost', position: { x: 50, y: 45 }, isClue: true, description: { 'pt-br': "Vidro fosco.", 'en-us': "Frosted glass." }, maskDescription: { 'pt-br': "A ANOMALIA É O SEU REFLEXO.", 'en-us': "THE ANOMALY IS YOUR REFLECTION." } }
    ]
  }
];

export const getIcon = (iconName: string) => {
  const props = { className: "w-full h-full" };
  switch (iconName) {
    case 'Key': return <Key {...props} />;
    case 'Monitor': return <Monitor {...props} />;
    case 'DoorClosed': return <DoorClosed {...props} />;
    case 'Ghost': return <Ghost {...props} />;
    case 'Database': return <Database {...props} />;
    case 'ArrowUp': return <ArrowUp {...props} />;
    case 'ArrowDown': return <ArrowDown {...props} />;
    case 'ArrowLeft': return <ArrowLeft {...props} />;
    case 'ArrowRight': return <ArrowRight {...props} />;
    case 'BatteryCharging': return <BatteryCharging {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Info': return <Info {...props} />;
    case 'Trash2': return <Trash2 {...props} />;
    case 'Power': return <Power {...props} />;
    case 'Coffee': return <Coffee {...props} />;
    case 'Footprints': return <Footprints {...props} />;
    case 'FileText': return <FileText {...props} />;
    case 'CameraOff': return <CameraOff {...props} />;
    case 'Pill': return <Pill {...props} />;
    case 'ImageIcon': return <ImageIcon {...props} />;
    case 'Volume2': return <Volume2 {...props} />;
    case 'VolumeX': return <VolumeX {...props} />;
    case 'Eye': return <Eye {...props} />;
    case 'EyeOff': return <EyeOff {...props} />;
    case 'Hash': return <Hash {...props} />;
    case 'AlertTriangle': return <AlertTriangle {...props} />;
    case 'Terminal': return <Terminal {...props} />;
    case 'Timer': return <Timer {...props} />;
    default: return <HelpCircle {...props} />;
  }
};
