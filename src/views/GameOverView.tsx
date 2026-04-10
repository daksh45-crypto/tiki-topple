import { useGameStore } from '../store/gameStore';
import { getPlayerColorHex } from './PlayingView';

export default function GameOverView() {
  const { players, resetGame } = useGameStore();

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="glass-panel p-10 rounded-3xl w-full max-w-2xl text-center space-y-8 absolute shadow-[0_0_50px_#FFA032]">
        
        <h1 className="text-6xl font-display text-tiki-orange mb-2 animate-bounce">Game Over</h1>
        
        <div className="py-6">
          <h2 className="text-2xl text-white/70">Tiki Master</h2>
          <div className="text-5xl font-display mt-2" style={{ color: getPlayerColorHex(winner.color) }}>
            👑 {winner.name} 👑
          </div>
        </div>

        <div className="space-y-4">
          {sortedPlayers.map((p, i) => (
            <div key={p.id} className="flex items-center justify-between bg-black/40 p-4 rounded-xl">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-white/30 w-8">{i + 1}</span>
                <span className="text-xl font-bold" style={{ color: getPlayerColorHex(p.color) }}>{p.name}</span>
              </div>
              <span className="text-2xl font-mono">{p.score}</span>
            </div>
          ))}
        </div>

        <button onClick={resetGame} className="tiki-btn text-xl px-12 py-4 mt-8">
          Play Again
        </button>
      </div>
    </div>
  );
}
