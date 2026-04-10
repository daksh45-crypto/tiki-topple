import { create } from 'zustand';
import type { GameState, Player } from '../types';
import { INITIAL_TIKIS, generateHand, generateSecretCards } from '../constants';

interface GameStore extends GameState {
  selectedCardId: string | null;
  setSelectedCard: (id: string | null) => void;
  setupGame: (players: Omit<Player, 'hand' | 'secretTiki' | 'score'>[]) => void;
  playCard: (playerId: string, cardId: string, targetTikiId?: string) => void;
  startNextRound: () => void;
  calculateScores: () => void;
  resetGame: () => void;
}


export const useGameStore = create<GameStore>((set, get) => ({
  selectedCardId: null,
  setSelectedCard: (id) => set({ selectedCardId: id }),
  tikis: [],
  removedTikis: [],
  players: [],
  currentPlayerIndex: 0,
  currentRound: 1,
  totalRounds: 4,
  phase: 'SETUP',
  firstPlayerIndex: 0,
  log: [],
  isRoundFirstTurn: true,
  setupGame: (playerInfos) => {
    const playerCount = playerInfos.length;
    const totalRounds = playerCount === 2 || playerCount === 4 ? 4 : 3;

    const initialPlayers: Player[] = playerInfos.map((p) => ({
      ...p,
      hand: [],
      secretTiki: null,
      score: 0,
    }));

    set({
      players: initialPlayers,
      totalRounds,
      currentPlayerIndex: 0,
      firstPlayerIndex: 0,
      currentRound: 1,
    });
    
    get().startNextRound();
  },

  startNextRound: () => {
    const { players, firstPlayerIndex, currentRound } = get();
    
    // Shuffle tikis
    const shuffledTikis = [...INITIAL_TIKIS].sort(() => Math.random() - 0.5);
    
    // Deal Secret Cards
    const secretCards = generateSecretCards(players.length);
    
    // Deal Hands
    const updatedPlayers = players.map((p, i) => ({
      ...p,
      hand: generateHand(players.length),
      secretTiki: secretCards[i],
    }));

    set((state) => ({
      tikis: shuffledTikis,
      removedTikis: [],
      players: updatedPlayers,
      currentPlayerIndex: firstPlayerIndex,
      firstPlayerIndex: (firstPlayerIndex + 1) % players.length,
      phase: 'PLAYING',
      log: [...state.log, `Round ${currentRound} started.`],
      isRoundFirstTurn: true,
    }));
  },

  playCard: (playerId, cardId, targetTikiId) => {
    const state = get();
    const playerIndex = state.players.findIndex(p => p.id === playerId);
    if (playerIndex !== state.currentPlayerIndex) return; // Not their turn
    if (state.phase !== 'PLAYING') return;

    const player = state.players[playerIndex];
    const cardIndex = player.hand.findIndex(c => c.id === cardId);
    if (cardIndex === -1) return;
    const card = player.hand[cardIndex];

    // Rule enforcement: Toast cannot be the VERY FIRST card played in a round
    if (card.type === 'TOAST' && state.isRoundFirstTurn) {
        // Validation should ideally happen in UI, but double check here
        console.warn("Tiki Toast cannot be played as the first card of the round.");
        return; 
    }

    let newTikis = [...state.tikis];
    let newRemoved = [...state.removedTikis];
    let logMsg = `${player.name} played ${card.name}.`;

    if (card.type === 'TOAST') {
      const bottomTiki = newTikis.pop();
      if (bottomTiki) {
        newRemoved.push(bottomTiki);
        logMsg = `${player.name} used ${card.name} to remove ${bottomTiki.name}.`;
      }
    } else if (targetTikiId) {
      const tikiIndex = newTikis.findIndex(t => t.id === targetTikiId);
      if (tikiIndex !== -1) {
        const tiki = newTikis[tikiIndex];
        let newIndex = tikiIndex;

        if (card.type === 'TOPPLE') {
          newIndex = newTikis.length - 1;
          logMsg = `${player.name} Toppled ${tiki.name} to the bottom.`;
        } else if (card.type === 'UP1') {
          newIndex = Math.max(0, tikiIndex - 1);
          logMsg = `${player.name} moved ${tiki.name} up 1.`;
        } else if (card.type === 'UP2') {
          newIndex = Math.max(0, tikiIndex - 2);
          logMsg = `${player.name} moved ${tiki.name} up 2.`;
        } else if (card.type === 'UP3') {
          newIndex = Math.max(0, tikiIndex - 3);
          logMsg = `${player.name} moved ${tiki.name} up 3.`;
        }

        // Apply movement
        newTikis.splice(tikiIndex, 1);
        newTikis.splice(newIndex, 0, tiki);
      }
    }

    // Remove card from hand
    const updatedHand = [...player.hand];
    updatedHand.splice(cardIndex, 1);
    
    const updatedPlayers = [...state.players];
    updatedPlayers[playerIndex] = { ...player, hand: updatedHand };

    // Advance Turn
    let nextPlayerIndex = (playerIndex + 1) % updatedPlayers.length;
    
    // Skip players with no cards
    let checks = 0;
    while(updatedPlayers[nextPlayerIndex].hand.length === 0 && checks < updatedPlayers.length) {
        nextPlayerIndex = (nextPlayerIndex + 1) % updatedPlayers.length;
        checks++;
    }

    // Check round end
    const totalCardsLeft = updatedPlayers.reduce((acc, p) => acc + p.hand.length, 0);
    const roundOver = newTikis.length <= 3 || totalCardsLeft === 0;

    set({
      tikis: newTikis,
      removedTikis: newRemoved,
      players: updatedPlayers,
      currentPlayerIndex: nextPlayerIndex,
      isRoundFirstTurn: false,
      selectedCardId: null,
      log: [...state.log, logMsg],
    });

    if (roundOver) {
      setTimeout(() => {
        get().calculateScores();
      }, 1000);
    }
  },

  calculateScores: () => {
    const { players, tikis, currentRound, totalRounds } = get();
    
    const updatedPlayers = players.map(p => {
      let roundScore = 0;
      if (p.secretTiki) {
        // Top Tiki = 9 pts if #1
        if (tikis[0] && tikis[0].id === p.secretTiki.topTikiId) roundScore += 9;
        
        // Middle Tiki = 5 pts if #1 or #2
        if (tikis.findIndex(t => t.id === p.secretTiki?.middleTikiId) < 2 && tikis.findIndex(t => t.id === p.secretTiki?.middleTikiId) !== -1) roundScore += 5;

        // Bottom Tiki = 2 pts if #1, #2, or #3
        if (tikis.findIndex(t => t.id === p.secretTiki?.bottomTikiId) < 3 && tikis.findIndex(t => t.id === p.secretTiki?.bottomTikiId) !== -1) roundScore += 2;
      }
      return { ...p, score: p.score + roundScore };
    });

    const isGameOver = currentRound >= totalRounds;

    set(state => ({
      players: updatedPlayers,
      phase: isGameOver ? 'GAME_OVER' : 'ROUND_END',
      log: [...state.log, `Round ${currentRound} ended.`],
      currentRound: isGameOver ? currentRound : currentRound + 1
    }));
  },

  resetGame: () => {
    set({ phase: 'SETUP', log: [] });
  }
}));
