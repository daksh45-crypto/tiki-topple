import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import type { PlayerColor } from '../types';

const PLAYER_COLORS: PlayerColor[] = ['Red', 'Blue', 'Green', 'Yellow'];

export default function SetupView() {
  const setupGame = useGameStore(state => state.setupGame);
  const [playerCount, setPlayerCount] = useState(2);
  const [players, setPlayers] = useState([
    { id: '1', name: 'Player 1', color: PLAYER_COLORS[0], isAI: false },
    { id: '2', name: 'Player 2', color: PLAYER_COLORS[1], isAI: false },
  ]);

  const handleCountChange = (count: number) => {
    setPlayerCount(count);
    const newPlayers = [...players];
    while (newPlayers.length < count) {
      const pCount = newPlayers.length + 1;
      newPlayers.push({
        id: pCount.toString(),
        name: `Player ${pCount}`,
        color: PLAYER_COLORS[pCount - 1],
        isAI: false
      });
    }
    setPlayers(newPlayers.slice(0, count));
  };

  const start = () => {
    setupGame(players);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="glass-panel p-8 rounded-2xl w-full max-w-lg mx-4">
        <h1 className="text-4xl text-center mb-8">Tiki Topple</h1>
        
        <div className="mb-6">
          <h2 className="text-xl mb-4 text-white">Number of Players</h2>
          <div className="flex gap-4">
            {[2, 3, 4].map(num => (
              <button
                key={num}
                onClick={() => handleCountChange(num)}
                className={`flex-1 py-2 rounded-lg font-bold border-2 transition-colors ${
                  playerCount === num 
                    ? 'border-tiki-orange bg-tiki-orange/20 text-tiki-orange' 
                    : 'border-white/20 text-white/70 hover:border-white/50'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {players.map((p, i) => (
            <div key={p.id} className="bg-black/30 p-4 rounded-xl flex items-center justify-between">
              <div>
                <input 
                  type="text" 
                  value={p.name}
                  onChange={(e) => {
                    const newP = [...players];
                    newP[i].name = e.target.value;
                    setPlayers(newP);
                  }}
                  className="bg-transparent text-lg font-bold outline-none border-b border-dashed border-white/30 focus:border-white w-32"
                />
                <span className={`ml-4 px-2 py-1 text-xs rounded font-bold uppercase 
                  ${p.color === 'Red' ? 'bg-red-500' : p.color === 'Blue' ? 'bg-blue-500' : p.color === 'Green' ? 'bg-green-500' : 'bg-yellow-500 text-black'}`}>
                  {p.color}
                </span>
              </div>
              
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <input 
                  type="checkbox" 
                  checked={p.isAI}
                  onChange={(e) => {
                    const newP = [...players];
                    newP[i].isAI = e.target.checked;
                    setPlayers(newP);
                  }}
                  className="accent-tiki-orange w-4 h-4"
                />
                AI Player
              </label>
            </div>
          ))}
        </div>

        <button onClick={start} className="tiki-btn w-full py-4 text-xl">
          Start Game
        </button>
      </div>
    </div>
  );
}
