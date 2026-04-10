import { useGameStore } from '../store/gameStore';
import type { CardAction } from '../types';

export function aIMakeMove() {
  const store = useGameStore.getState();
  const player = store.players[store.currentPlayerIndex];
  if (!player || !player.isAI || store.phase !== 'PLAYING') return;

  const validMoves: { cardId: string, tikiId: string | null, score: number }[] = [];

  const hand = player.hand;
  const tikis = store.tikis;

  hand.forEach(card => {
    // Check TOAST
    if (card.type === 'TOAST') {
      if (store.isRoundFirstTurn) return; // Cannot play Toast first
      const bottomTiki = tikis[tikis.length - 1];
      if (bottomTiki) {
        validMoves.push({ cardId: card.id, tikiId: bottomTiki.id, score: evaluateMove(store, player, card.type, tikis.length - 1) });
      }
    } else {
      // Check other cards for all valid positions
      tikis.forEach((tiki, index) => {
        if (isValidTarget(card.type, index, tikis.length)) {
          validMoves.push({ cardId: card.id, tikiId: tiki.id, score: evaluateMove(store, player, card.type, index) });
        }
      });
    }
  });

  if (validMoves.length === 0) return; // AI is stuck (shouldn't happen)

  // Sort by score descending
  validMoves.sort((a, b) => b.score - a.score);

  // Add slight randomness by picking among the top moves
  const bestScore = validMoves[0].score;
  const topMoves = validMoves.filter(m => m.score >= bestScore - 2); // anything within 2 points of best
  const selectedMove = topMoves[Math.floor(Math.random() * topMoves.length)];

  // Execute
  store.playCard(player.id, selectedMove.cardId, selectedMove.tikiId || undefined);
}

function isValidTarget(action: CardAction, index: number, total: number) {
  if (action === 'TOAST') return index === total - 1;
  if (action === 'TOPPLE') return index < total - 1;
  if (action === 'UP1' || action === 'UP2' || action === 'UP3') return index > 0;
  return false;
}

function evaluateMove(store: ReturnType<typeof useGameStore.getState>, player: any, action: CardAction, targetIndex: number) {
  // Simulate the move
  const tempTikis = [...store.tikis];
  const targetTiki = tempTikis[targetIndex];
  
  if (action === 'TOAST') {
    tempTikis.pop();
  } else {
    let newIndex = targetIndex;
    if (action === 'TOPPLE') newIndex = tempTikis.length - 1;
    if (action === 'UP1') newIndex = Math.max(0, targetIndex - 1);
    if (action === 'UP2') newIndex = Math.max(0, targetIndex - 2);
    if (action === 'UP3') newIndex = Math.max(0, targetIndex - 3);

    tempTikis.splice(targetIndex, 1);
    tempTikis.splice(newIndex, 0, targetTiki);
  }

  // Calculate score difference for this AI
  const scoreAfter = calcBoardScore(tempTikis, player.secretTiki);
  const scoreBefore = calcBoardScore(store.tikis, player.secretTiki);
  let netScore = scoreAfter - scoreBefore;

  // We should also factor if we are helping opponents, but since we don't know their secrets,
  // we just assume any tiki that is NOT ours moving up is slightly bad (-1 pt per position gained).
  const myTikiIds = [player.secretTiki?.topTikiId, player.secretTiki?.middleTikiId, player.secretTiki?.bottomTikiId];
  if (!myTikiIds.includes(targetTiki.id) && action !== 'TOPPLE' && action !== 'TOAST') {
    netScore -= 1; // penalized for moving non-owned tikis up
  }
  if (myTikiIds.includes(targetTiki.id) && (action === 'TOPPLE' || action === 'TOAST')) {
    netScore -= 50; // heavily penalize toppling/toasting own tiki
  }

  return netScore;
}

function calcBoardScore(tikis: any[], secret: any) {
  if (!secret) return 0;
  let s = 0;
  if (tikis[0]?.id === secret.topTikiId) s += 9;
  
  const midIdx = tikis.findIndex(t => t.id === secret.middleTikiId);
  if (midIdx !== -1 && midIdx < 2) s += 5;

  const botIdx = tikis.findIndex(t => t.id === secret.bottomTikiId);
  if (botIdx !== -1 && botIdx < 3) s += 2;

  return s;
}
