
import { useState } from 'react';
import Background from './components/Background.jsx';
import HomePage from './components/HomePage.jsx';
import HowToPlay from './components/HowToPlay.jsx';
import DifficultySelect from './components/DifficultySelect.jsx';
import GameScreen from './components/GameScreen.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import PlayerSetup from './components/PlayerSetup.jsx';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [difficulty, setDifficulty] = useState('easy');
  const [runId, setRunId] = useState(0);
  const [player, setPlayer] = useState(null);

  const startGame = (level) => {
    setDifficulty(level);
    setRunId((n) => n + 1);
    setScreen('game');
  };

  const handlePlayerReady = (playerData) => {
    setPlayer(playerData);
    setScreen('difficulty');
  };

  const go = (name) => () => setScreen(name);

  return (
    <div className="app">
      <Background />

      {screen === 'home' && (
        <HomePage
          onStart={go('player')}
          onHowTo={go('how')}
          onLeaderboard={go('leaderboard')}
        />
      )}

      {screen === 'player' && (
        <PlayerSetup
          onPlayerReady={handlePlayerReady}
          onBack={go('home')}
        />
      )}

      {screen === 'how' && (
        <HowToPlay onBack={go('home')} onStart={go('player')} />
      )}

      {screen === 'difficulty' && (
        <DifficultySelect
          onSelect={startGame}
          onBack={go('player')}
        />
      )}

      {screen === 'game' && (
        <GameScreen
          key={runId}
          difficulty={difficulty}
          playerId={player?.id}
          onHome={go('home')}
          onChangeDifficulty={go('difficulty')}
          onLeaderboard={go('leaderboard')}
        />
      )}

      {screen === 'leaderboard' && (
        <Leaderboard onBack={go('home')} onStart={go('player')} />
      )}
    </div>
  );
}
