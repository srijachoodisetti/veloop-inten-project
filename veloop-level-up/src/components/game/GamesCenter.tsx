import React, { useState } from 'react';
import { gamesList } from '../../data/gamesData';
import type { GameId } from '../../types/game';
import Badge from '../common/Badge';
import { Gamepad2, Play, Lock, Unlock, Sparkles, TrendingUp } from 'lucide-react';
import { useXP } from '../../hooks/useXP';
import GameContainer from './GameContainer';
import MemoryMatchGame from './memory/MemoryMatchGame';
import SpeedReactionGame from './reaction/SpeedReactionGame';
import BrainQuizGame from './quiz/BrainQuizGame';
import NumberSequenceGame from './sequence/NumberSequenceGame';
import CoinCatcherGame from './catcher/CoinCatcherGame';
import ColorPatternGame from './pattern/ColorPatternGame';
import WordScrambleGame from './word/WordScrambleGame';
import TempleRunnerGame from './runner/TempleRunnerGame';

export const GamesCenter: React.FC = () => {
  const [selectedGameId, setSelectedGameId] = useState<GameId | null>(null);
  const [lockedModalGame, setLockedModalGame] = useState<{
    title: string;
    minLevel: number;
  } | null>(null);

  const { level: userLevel, xp, setUserLevel } = useXP();

  // If a game is actively running, render that game arena
  if (selectedGameId === 'quick-tap') {
    return <GameContainer onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'memory-match') {
    return <MemoryMatchGame onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'speed-reaction') {
    return <SpeedReactionGame onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'brain-quiz') {
    return <BrainQuizGame onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'number-sequence') {
    return <NumberSequenceGame onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'coin-catcher') {
    return <CoinCatcherGame onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'color-pattern') {
    return <ColorPatternGame onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'word-scramble') {
    return <WordScrambleGame onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'temple-runner') {
    return <TempleRunnerGame theme="temple" onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'quantum-runner') {
    return <TempleRunnerGame theme="quantum" onBack={() => setSelectedGameId(null)} />;
  }
  if (selectedGameId === 'cyber-runner') {
    return <TempleRunnerGame theme="cyber" onBack={() => setSelectedGameId(null)} />;
  }

  const handleGameClick = (id: GameId, minLevel: number = 1, title?: string) => {
    if (minLevel > 1 && userLevel < minLevel) {
      setLockedModalGame({ title: title || 'Arcade Game', minLevel });
      return;
    }
    setSelectedGameId(id);
  };

  return (
    <div className="games-center-section">
      {/* Locked Game Requirement Modal Dialog */}
      {lockedModalGame && (
        <div
          className="modal show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.75)', zIndex: 1050 }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark text-white border border-warning shadow-lg">
              <div className="modal-header border-bottom border-secondary">
                <h5 className="modal-title d-flex align-items-center gap-2 text-warning">
                  <Lock size={18} /> Level {lockedModalGame.minLevel} Required
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setLockedModalGame(null)}
                />
              </div>
              <div className="modal-body text-center py-4">
                <div className="p-3 rounded-circle bg-warning bg-opacity-25 text-warning d-inline-flex mb-3">
                  <Lock size={36} />
                </div>
                <h4 className="fw-bold mb-2">{lockedModalGame.title}</h4>
                <p className="text-secondary small mb-3">
                  This game <strong className="text-warning">opens after Level {lockedModalGame.minLevel}</strong>.
                </p>
                <div className="p-3 bg-dark rounded-3 border border-secondary border-opacity-25 text-start small mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-secondary">Your Current Level:</span>
                    <span className="text-white fw-bold">Level {userLevel}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-secondary">Opens After:</span>
                    <span className="text-gold fw-bold">Level {lockedModalGame.minLevel}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-secondary">Current XP:</span>
                    <span className="text-info fw-bold">{xp.toLocaleString()} XP</span>
                  </div>
                </div>
                <p className="text-secondary small mb-0">
                  Play available games and complete earning tasks to reach Level {lockedModalGame.minLevel} and unlock this game!
                </p>
              </div>
              <div className="modal-footer border-top border-secondary d-flex justify-content-between">
                {setUserLevel && (
                  <button
                    type="button"
                    className="btn btn-outline-warning btn-sm d-flex align-items-center gap-1"
                    onClick={() => {
                      setUserLevel(lockedModalGame.minLevel);
                      setLockedModalGame(null);
                    }}
                  >
                    <Unlock size={14} /> Test Unlock Now (Lvl {lockedModalGame.minLevel})
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setLockedModalGame(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clean, Simple Header Showing ONLY Present Level */}
      <div className="veloop-card p-4 p-md-5 mb-4">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <div className="d-flex align-items-center gap-2">
            <Badge variant="gold" size="sm">
              Interactive Games
            </Badge>
            <Badge variant="green" size="sm">
              11 Games Available
            </Badge>
          </div>

          {/* Clean Present Level Pill */}
          <span className="badge bg-gold-gradient text-dark fw-bold px-3 py-2 d-flex align-items-center gap-1 rounded-pill shadow-sm" style={{ fontSize: '0.85rem' }}>
            <TrendingUp size={15} /> Level {userLevel}
          </span>
        </div>

        <h2 className="text-white fw-bold mb-2 d-flex align-items-center gap-2">
          <Gamepad2 size={26} className="text-gold" />
          Games
        </h2>
        <p className="text-secondary fs-6 mb-0" style={{ maxWidth: '640px' }}>
          Play simple interactive challenges to test your reflexes, memory, and knowledge while earning bonus XP.
        </p>
      </div>

      {/* Game Cards Grid */}
      <div className="row g-3 g-md-4">
        {gamesList.map((game) => {
          const reqLevel = game.minLevel || 1;
          const isHighTier = reqLevel >= 10;
          const isLocked = isHighTier && userLevel < reqLevel;

          return (
            <div key={game.id} className="col-12 col-md-6 col-lg-4">
              <div
                className={`veloop-card p-4 h-100 d-flex flex-column justify-content-between border transition-all ${
                  isLocked ? 'border-warning border-opacity-25 opacity-75' : 'border-subtle hover-lift'
                }`}
              >
                <div>
                  {/* Top card header */}
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <div className={`p-2 rounded-3 ${isLocked ? 'bg-warning bg-opacity-25 text-warning' : 'bg-warning-subtle text-warning'}`}>
                        {game.category === 'Runner' ? <Sparkles size={20} /> : <Gamepad2 size={20} />}
                      </div>
                      <div>
                        <h5 className="text-white fw-bold mb-0">{game.title}</h5>
                        <span className="small text-secondary" style={{ fontSize: '0.75rem' }}>
                          {game.category} • Max {game.maxXP} XP
                        </span>
                      </div>
                    </div>

                    {/* Level Requirement Badge ONLY for games that open after level 10 */}
                    {isHighTier && (
                      <span
                        className={`badge ${
                          isLocked
                            ? 'bg-warning bg-opacity-10 text-warning border border-warning border-opacity-50'
                            : 'bg-success bg-opacity-10 text-success border border-success border-opacity-50'
                        } px-2 py-1 d-flex align-items-center gap-1`}
                        style={{ fontSize: '0.72rem' }}
                      >
                        {isLocked ? <Lock size={11} /> : <Unlock size={11} />}
                        Opens after Level {reqLevel}
                      </span>
                    )}
                  </div>

                  <p className="text-secondary small mb-4" style={{ minHeight: '44px' }}>
                    {game.description}
                  </p>
                </div>

                <div className="mt-3">
                  {isLocked ? (
                    <button
                      type="button"
                      className="btn btn-outline-warning w-100 fw-semibold d-flex align-items-center justify-content-center gap-2 py-2 text-nowrap rounded-3 transition-all"
                      onClick={() => handleGameClick(game.id, reqLevel, game.title)}
                    >
                      <Lock size={15} className="flex-shrink-0" />
                      <span>Opens at Level {reqLevel}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-warning w-100 fw-semibold d-flex align-items-center justify-content-center gap-2 py-2 text-dark text-nowrap rounded-3 shadow-sm transition-all"
                      onClick={() => handleGameClick(game.id, reqLevel, game.title)}
                    >
                      <Play size={16} fill="currentColor" className="flex-shrink-0" />
                      <span>Play</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GamesCenter;
