
export type Language = 'pt-br' | 'en-us';

export type GameState = 'exploring' | 'hacking' | 'dialogue' | 'gameover' | 'ending' | 'achievements' | 'briefing' | 'final_choice' | 'mission_report' | 'loading';

export type HackingMode = 'MEMORY' | 'KEYSTROKE' | 'POINT_CLICK';

export interface Achievement {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  unlocked: boolean;
}

export interface SceneElement {
  id: string;
  name: string;
  icon: string;
  position: { x: number; y: number };
  isClue: boolean;
  description: Record<Language, string>;
  maskDescription: Record<Language, string>;
  hiddenUnlessMask?: boolean;
  isLore?: boolean;
}

export interface Scene {
  id: number;
  title: string;
  elements: SceneElement[];
}
