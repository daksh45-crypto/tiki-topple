import { useGameStore } from '../store/gameStore';
import type { Player } from '../types';
import { getPlayerColorHex } from '../views/PlayingView';
import { INITIAL_TIKIS } from '../constants';
import { useState } from 'react';

export default function PlayerPanel({ player }: { player: Player }) {
  const { currentPlayerIndex, players } = useGameStore();
  const isCurrent = players[currentPlayerIndex]?.id === player.id;
  const [showSecret, setShowSecret] = useState(false);

  // We find the names of the tikis in the secret card
  const st = player.secretTiki;
  const topTiki = INITIAL_TIKIS.find(t => t.id === st?.topTikiId);
  const midTiki = INITIAL_TIKIS.find(t => t.id === st?.middleTikiId);
  const botTiki = INITIAL_TIKIS.find(t => t.id === st?.bottomTikiId);

  return (
    <div className={`glass-panel p-4 rounded-xl transition-all duration-300 relative border-2 ${isCurrent ? 'border-tiki-orange scale-105 shadow-[0_0_15px_rgba(255,160,50,0.3)]' : 'border-transparent'}`}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-display font-bold text-lg" style={{ color: getPlayerColorHex(player.color) }}>
          {player.name}
        </h3>
        <span className="bg-white/10 px-2 py-1 rounded text-sm font-mono">
          Score: {player.score}
        </span>
      </div>

      <div className="text-xs text-white/50 mb-2">
        Cards in hand: <span className="text-white">{player.hand.length}</span>
      </div>

      {/* Secret Tiki */}
      <div 
        className="mt-4 p-2 bg-black/40 rounded-lg relative cursor-pointer group overflow-hidden"
        onMouseEnter={() => setShowSecret(true)}
        onMouseLeave={() => setShowSecret(false)}
      >
        <div className="text-xs font-bold text-white/50 mb-2">Secret Goals</div>
        
        <div className={`transition-opacity duration-300 ${!showSecret && !player.isAI && isCurrent ? 'opacity-0' : 'opacity-100'}`}>
          {player.isAI || (isCurrent && showSecret) ? (
            <div className="flex flex-col gap-1 text-sm">
              <div className="flex justify-between w-full">
                <span className="w-4 h-4 rounded-full flex-shrink-0" style={{backgroundColor: topTiki?.color}}></span>
                <span className="flex-1 ml-2">{topTiki?.name}</span>
                <span className="text-tiki-orange font-bold">9</span>
              </div>
              <div className="flex justify-between w-full">
                <span className="w-4 h-4 rounded-full flex-shrink-0" style={{backgroundColor: midTiki?.color}}></span>
                <span className="flex-1 ml-2">{midTiki?.name}</span>
                <span className="text-tiki-orange font-bold">5</span>
              </div>
              <div className="flex justify-between w-full">
                <span className="w-4 h-4 rounded-full flex-shrink-0" style={{backgroundColor: botTiki?.color}}></span>
                <span className="flex-1 ml-2">{botTiki?.name}</span>
                <span className="text-tiki-orange font-bold">2</span>
              </div>
            </div>
          ) : (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 font-bold backdrop-blur-sm z-10">
               {isCurrent ? 'Hover to reveal' : 'Hidden'}
             </div>
          )}
        </div>
        {(!showSecret || (!isCurrent && !player.isAI)) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 font-bold backdrop-blur-sm z-10 transition-opacity">
            {isCurrent ? 'Hover to reveal' : 'Hidden'}
          </div>
        )}
      </div>
    </div>
  );
}
