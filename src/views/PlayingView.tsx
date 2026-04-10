import { useGameStore } from '../store/gameStore';
import GameBoard from '../components/GameBoard';
import { useEffect } from 'react';
import { aIMakeMove } from '../utils/ai';

export default function PlayingView() {
  const { players, currentPlayerIndex } = useGameStore();

  // Handle AI turn
  useEffect(() => {
    const currentPlayer = players[currentPlayerIndex];
    if (currentPlayer && currentPlayer.isAI) {
      const timer = setTimeout(() => {
        aIMakeMove();
      }, 1500); 
      return () => clearTimeout(timer);
    }
  }, [currentPlayerIndex, players]);

  return (
    <div className="flex flex-col h-screen max-h-screen pt-4">
      <header className="px-6 pb-2 text-center shrink-0">
        <h1 className="text-3xl font-display text-tiki-orange">Tiki Topple <span className="text-sm text-white/50 ml-2">Round {useGameStore.getState().currentRound}</span></h1>
        <div className="inline-block mt-2 px-6 py-1 rounded-full bg-black/40 border border-white/10 font-bold text-lg">
          <span style={{color: getPlayerColorHex(players[currentPlayerIndex]?.color)}}>
            {players[currentPlayerIndex]?.name}'s Turn
          </span>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <GameBoard />
      </div>
    </div>
  );
}

// Helper
export function getPlayerColorHex(color?: string) {
  switch(color) {
    case 'Red': return '#EF4444';
    case 'Blue': return '#3B82F6';
    case 'Green': return '#22C55E';
    case 'Yellow': return '#EAB308';
    default: return '#FFFFFF';
  }
}
