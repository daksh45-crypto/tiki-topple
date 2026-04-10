import { useGameStore } from '../store/gameStore';
import TikiStack from './TikiStack';
import Hand from './Hand';
import PlayerPanel from './PlayerPanel';

export default function GameBoard() {
  const { players, log } = useGameStore();

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex-1 flex px-4 gap-4 overflow-hidden">
        {/* Left Panels */}
        <div className="w-1/4 max-w-xs flex flex-col gap-4 overflow-y-auto no-scrollbar pb-4">
          {players.slice(0, 2).map(p => (
            <PlayerPanel key={p.id} player={p} />
          ))}
        </div>

        {/* Center Board */}
        <div className="flex-1 flex justify-center py-4 relative">
          <TikiStack />
        </div>

        {/* Right Panels */}
        <div className="w-1/4 max-w-xs flex flex-col gap-4 overflow-y-auto no-scrollbar pb-4">
          {players.slice(2, 4).map(p => (
            <PlayerPanel key={p.id} player={p} />
          ))}

          {/* Game Log */}
          <div className="glass-panel rounded-xl p-4 mt-auto max-h-48 overflow-y-auto flex flex-col-reverse no-scrollbar">
            {log.slice(-10).reverse().map((entry, i) => (
              <div key={i} className="text-xs text-white/70 py-1 border-b border-white/5 last:border-0">
                {entry}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hand / Footer */}
      <div className="h-48 shrink-0 bg-tiki-navy/80 border-t border-white/10 flex items-center justify-center p-4">
        <Hand />
      </div>
    </div>
  );
}
