export type PlayerColor = 'Red' | 'Blue' | 'Green' | 'Yellow';
export type CardAction = 'UP1' | 'UP2' | 'UP3' | 'TOPPLE' | 'TOAST';
export type GamePhase = 'SETUP' | 'PLAYING' | 'ROUND_END' | 'GAME_OVER';

export interface ActionCard {
  id: string;        // Unique instance ID
  type: CardAction;  // Action type
  name: string;      // Display name
  description: string;
}

export interface SecretTikiCard {
  id: string;
  topTikiId: string;    // Scores 9 if #1
  middleTikiId: string; // Scores 5 if #1 or #2
  bottomTikiId: string; // Scores 2 if #1, #2, or #3
}

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
  hand: ActionCard[];
  secretTiki: SecretTikiCard | null;
  score: number;
  isAI: boolean;
}

export interface Tiki {
  id: string;
  name: string;
  color: string;     // Hex value or Tailwind class
  symbol: string;    // Starfish, Shell, Fish-bone
}

export interface GameState {
  tikis: Tiki[];            // Active ordered stack (0 = top/best, 8 = bottom/worst)
  removedTikis: Tiki[];     // Tikis removed by Toasts
  players: Player[];
  currentPlayerIndex: number;
  currentRound: number;
  totalRounds: number;
  phase: GamePhase;
  firstPlayerIndex: number; // Rotates each round
  log: string[];            // Game event log for UI
  isRoundFirstTurn: boolean; // True if it's the very first play of the round (for Toast rule)
}
