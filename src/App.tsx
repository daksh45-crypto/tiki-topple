import { useGameStore } from './store/gameStore';
import SetupView from './views/SetupView';
import PlayingView from './views/PlayingView';
import RoundEndView from './views/RoundEndView';
import GameOverView from './views/GameOverView';

function App() {
  const phase = useGameStore(state => state.phase);

  return (
    <div className="tiki-bg min-h-screen text-white font-body selection:bg-tiki-orange">
      {phase === 'SETUP' && <SetupView />}
      {phase === 'PLAYING' && <PlayingView />}
      {phase === 'ROUND_END' && <RoundEndView />}
      {phase === 'GAME_OVER' && <GameOverView />}
    </div>
  );
}

export default App;
