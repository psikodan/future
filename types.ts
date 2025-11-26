export enum CharacterTrait {
  STRATEGIST = 'Stratejist', // Risk/Reward, Defense
  SYSTEMIZER = 'Sistemci', // Safety, Analysis
  BUILDER = 'Yapıcı', // Mechanics, Puzzles
  EXPLORER = 'Kaşif', // Coding, Discovery
  CONNECTOR = 'Bağ Kurucu', // Empathy, Communication
  DESIGNER = 'Tasarımcı', // Creativity, Aesthetics
  PATIENT = 'Sabırlı', // Detail oriented
}

export type TraitScores = Record<CharacterTrait, number>;

export interface ShadowData {
  clicks: number;
  hesitationTime: number; // Time spent before first interaction in a chapter
  totalTime: number;
  mistakes: number;
  audioEnabled: boolean;
}

export interface GameState {
  currentChapter: number;
  scores: TraitScores;
  history: string[]; // Narrative log
  playerName: string;
  shadowData: ShadowData;
  flagImage?: string; // Data URL
  gameComplete: boolean;
}

export const INITIAL_SCORES: TraitScores = {
  [CharacterTrait.STRATEGIST]: 0,
  [CharacterTrait.SYSTEMIZER]: 0,
  [CharacterTrait.BUILDER]: 0,
  [CharacterTrait.EXPLORER]: 0,
  [CharacterTrait.CONNECTOR]: 0,
  [CharacterTrait.DESIGNER]: 0,
  [CharacterTrait.PATIENT]: 0,
};

export const INITIAL_SHADOW_DATA: ShadowData = {
  clicks: 0,
  hesitationTime: 0,
  totalTime: 0,
  mistakes: 0,
  audioEnabled: true,
};

export interface ChapterProps {
  onComplete: (scores: Partial<TraitScores>, log: string, shadow: Partial<ShadowData>) => void;
  isActive: boolean;
}