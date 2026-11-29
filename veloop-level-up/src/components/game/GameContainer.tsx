import React, { useState } from 'react';
import { useXP } from '../../hooks/useXP';
import GameStart from './GameStart';
import GamePlay from './GamePlay';
import GameResult from './GameResult';
import { ArrowLeft } from 'lucide-react';

type GameScreen = 'start' | 'play' | 'result';

interface GameContainerProps {
  onBack?: () => void;
}

export const GameContainer: React.FC<GameContainerProps> = ({ onBack }) => {
  const { recordGameSession, getGameBestScore } = useXP();
  const [screen, setScreen] = useState<GameScreen>('start');
  const [lastScore, setLastScore] = useState(0);
  const [lastXPEarned, setLastXPEarned] = useState(0);

  const highScore = getGameBestScore('quick-tap');

  const handleStartGame = () => {
    setScreen('play');
  };

  const handleGameOver = (finalScore: number) => {
    setLastScore(finalScore);

    // Calculate XP based on performance tier
    let earnedXP: number;
    if (finalScore >= 90) {
      earnedXP = 900;
    } else if (finalScore >= 60) {
      earnedXP = 750;
    } else if (finalScore >= 30) {
      earnedXP = 500;
    } else {
      earnedXP = Math.max(250, finalScore * 10);
    }

    const { xpAwarded } = recordGameSession(
      'quick-tap',
      'Quick Tap Challenge',
      finalScore,
      earnedXP,
      `Tapped ${finalScore} times in 20s reflex challenge.`
    );

    setLastXPEarned(xpAwarded);
    setScreen('result');
  };

  const handlePlayAgain = () => {
    setScreen('play');
  };

  return (
    <div className="game-container-card veloop-card p-4 p-md-5">
      {onBack && (
        <div className="mb-4">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary rounded-pill d-inline-flex align-items-center gap-2"
            onClick={onBack}
          >
            <ArrowLeft size={16} /> Back to Games Center
          </button>
        </div>
      )}
      {screen === 'start' && (
        <GameStart onStartGame={handleStartGame} highScore={highScore} />
      )}
      {screen === 'play' && <GamePlay onGameOver={handleGameOver} />}
      {screen === 'result' && (
        <GameResult
          score={lastScore}
          xpEarned={lastXPEarned}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </div>
  );
};

export default GameContainer;
