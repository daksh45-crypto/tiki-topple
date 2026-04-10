import { useGameStore } from '../store/gameStore';
import type { Player } from '../types';
import { getPlayerColorHex } from './PlayingView';

export default function RoundEndView() {
  const { players, currentRound, startNextRound, totalRounds } = useGameStore();

  const isGameOver = currentRound > totalRounds;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="glass-panel p-10 rounded-3xl w-full max-w-4xl shadow-2xl relative overflow-hidden">
        
        <h1 className="text-5xl text-center mb-2 font-display text-tiki-orange drop-shadow-lg">
          Round {currentRound - 1} Complete!
        </h1>
        <p className="text-center text-white/50 mb-10">Secret cards revealed...</p>
        
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {players.map(p => (
            <PlayerScoreCard key={p.id} player={p} />
          ))}
        </div>

        {!isGameOver && (
          <div className="flex justify-center">
            <button onClick={startNextRound} className="tiki-btn text-2xl py-4 px-12">
              Start Round {currentRound}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function PlayerScoreCard({ player }: { player: Player }) {
  return (
    <div className="bg-black/40 rounded-xl p-6 w-64 border-t-4 shadow-xl" style={{ borderTopColor: getPlayerColorHex(player.color) }}>
      <h3 className="font-display text-2xl mb-2 text-center" style={{ color: getPlayerColorHex(player.color) }}>
        {player.name}
      </h3>
      <div className="flex justify-between items-center bg-white/5 rounded-lg px-4 py-2 mb-4">
        <span className="text-sm font-bold text-white/50 uppercase">Total Score</span>
        <span className="text-3xl font-mono text-tiki-orange">{player.score}</span>
      </div>
    </div>
  );
}
