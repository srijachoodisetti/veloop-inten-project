import React, { useState } from 'react';
import { useXP } from '../../../hooks/useXP';
import { ArrowLeft, RotateCcw, Zap, Trophy, Play, CheckCircle2, HelpCircle, Delete } from 'lucide-react';
import Badge from '../../common/Badge';

interface WordScrambleGameProps {
  onBack: () => void;
}

interface PuzzleWord {
  id: number;
  word: string;
  hint: string;
  category: string;
}

const WORDS: PuzzleWord[] = [
  { id: 1, word: 'FINTECH', hint: 'Technology innovation transforming financial services', category: 'Industry' },
  { id: 2, word: 'BLOCKCHAIN', hint: 'Decentralized cryptographic ledger of verified transactions', category: 'Architecture' },
  { id: 3, word: 'REWARDS', hint: 'Tier milestones, bonus multipliers, and loyalty points', category: 'Gamification' },
  { id: 4, word: 'PORTFOLIO', hint: 'A structured collection of digital investments and assets', category: 'Finance' },
  { id: 5, word: 'SECURITY', hint: 'Cryptographic protection against unauthorized account access', category: 'Safety' },
];

const scrambleString = (str: string): string[] => {
  const arr = str.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it's not identical to the original word
  if (arr.join('') === str && str.length > 3) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
};

export const WordScrambleGame: React.FC<WordScrambleGameProps> = ({ onBack }) => {
  const { recordGameSession, getGameBestScore } = useXP();

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [scrambledLetters, setScrambledLetters] = useState<{ id: number; char: string; used: boolean }[]>([]);
  const [selectedLetterIds, setSelectedLetterIds] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [result, setResult] = useState<{
    solvedCount: number;
    xpEarned: number;
    tier: string;
    isNewBest: boolean;
  } | null>(null);

  const bestScore = getGameBestScore('word-scramble');

  const setupWord = (index: number) => {
    const target = WORDS[index];
    const scrambled = scrambleString(target.word).map((char, i) => ({
      id: i,
      char,
      used: false,
    }));
    setScrambledLetters(scrambled);
    setSelectedLetterIds([]);
    setShowHint(false);
    setFeedback(null);
  };

  const startGame = () => {
    setGameState('playing');
    setCurrentWordIndex(0);
    setScore(0);
    setResult(null);
    setupWord(0);
  };

  const handleTileClick = (tileId: number) => {
    if (feedback) return;
    const tile = scrambledLetters.find((l) => l.id === tileId);
    if (!tile || tile.used) return;

    // Mark as used and append to answer
    setScrambledLetters((prev) =>
      prev.map((l) => (l.id === tileId ? { ...l, used: true } : l))
    );
    setSelectedLetterIds((prev) => [...prev, tileId]);
  };

  const handleRemoveLetter = (tileId: number) => {
    if (feedback) return;
    setScrambledLetters((prev) =>
      prev.map((l) => (l.id === tileId ? { ...l, used: false } : l))
    );
    setSelectedLetterIds((prev) => prev.filter((id) => id !== tileId));
  };

  const handleClear = () => {
    if (feedback) return;
    setScrambledLetters((prev) => prev.map((l) => ({ ...l, used: false })));
    setSelectedLetterIds([]);
  };

  const handleCheckWord = () => {
    const currentTarget = WORDS[currentWordIndex];
    const currentAnswer = selectedLetterIds
      .map((id) => scrambledLetters.find((l) => l.id === id)?.char)
      .join('');

    if (currentAnswer.toUpperCase() === currentTarget.word.toUpperCase()) {
      setFeedback('correct');
      const nextScore = score + 1;
      setScore(nextScore);

      setTimeout(() => {
        advanceNextWord(nextScore);
      }, 900);
    } else {
      setFeedback('wrong');
      setTimeout(() => {
        setFeedback(null);
        handleClear();
      }, 900);
    }
  };

  const advanceNextWord = (currentFinalScore: number) => {
    const nextIndex = currentWordIndex + 1;
    if (nextIndex < WORDS.length) {
      setCurrentWordIndex(nextIndex);
      setupWord(nextIndex);
    } else {
      endGame(currentFinalScore);
    }
  };

  const endGame = (finalScore: number) => {
    setGameState('finished');
    let rawXP = 300;
    let tier = 'Decoder';

    if (finalScore >= 5) {
      rawXP = 900;
      tier = 'Master Cryptographer (5/5 Perfect)';
    } else if (finalScore >= 4) {
      rawXP = 750;
      tier = 'Fintech Analyst (4/5)';
    } else if (finalScore >= 3) {
      rawXP = 500;
      tier = 'Codebreaker (3/5)';
    }

    const { xpAwarded, isNewBest } = recordGameSession(
      'word-scramble',
      'Fintech Word Scramble',
      finalScore,
      rawXP,
      tier
    );

    setResult({
      solvedCount: finalScore,
      xpEarned: xpAwarded,
      tier,
      isNewBest,
    });
  };

  const currentTarget = WORDS[currentWordIndex];

  return (
    <div className="word-scramble-container">
      {/* Top Navigation */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm text-secondary d-flex align-items-center gap-2 rounded-pill px-3"
          onClick={onBack}
        >
          <ArrowLeft size={16} /> Back to Games
        </button>
        <div className="d-flex align-items-center gap-2">
          <Badge variant="blue" size="sm">
            Best: {bestScore} / 5
          </Badge>
          <Badge variant="gold" size="sm">
            Max +140 XP
          </Badge>
        </div>
      </div>

      {/* Main Game Card */}
      <div className="veloop-card p-4 p-md-5 rounded-4 border border-subtle">
        {gameState === 'idle' && (
          <div className="text-center py-4">
            <div
              className="d-inline-flex align-items-center justify-content-center p-3 rounded-circle mb-3"
              style={{ backgroundColor: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}
            >
              <HelpCircle size={36} />
            </div>
            <h3 className="text-white fw-bold mb-2">Fintech Word Scramble</h3>
            <p className="text-secondary small mb-4 mx-auto" style={{ maxWidth: '440px' }}>
              Unscramble the letters to reveal 5 essential fintech, blockchain, and reward terms. Earn up to +140 XP!
            </p>
            <button
              type="button"
              className="btn btn-warning fw-semibold text-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 shadow"
              onClick={startGame}
            >
              <Play size={16} fill="currentColor" /> Start Scramble
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div>
            {/* Header info */}
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <span className="text-secondary small d-block">Word</span>
                <span className="text-white fw-bold fs-5">
                  {currentWordIndex + 1} of {WORDS.length}
                </span>
              </div>
              <Badge variant="gold" size="sm">
                Category: {currentTarget.category}
              </Badge>
              <div>
                <span className="text-secondary small d-block">Score</span>
                <span className="text-gold fw-bold fs-5">{score} pts</span>
              </div>
            </div>

            {/* Hint Clue */}
            <div
              className="p-3 rounded-3 mb-4 border text-center"
              style={{ backgroundColor: 'rgba(28, 32, 53, 0.8)', borderColor: '#262e49' }}
            >
              <span className="text-secondary small d-block mb-1">Clue</span>
              <p className="text-white small mb-0 fw-medium">{currentTarget.hint}</p>
              {showHint && (
                <span className="badge bg-warning-subtle text-warning mt-2 small">
                  Starts with: "{currentTarget.word[0]}" &bull; Length: {currentTarget.word.length} letters
                </span>
              )}
            </div>

            {/* Answer Display Slots */}
            <div
              className={`d-flex flex-wrap justify-content-center gap-2 p-3 rounded-3 mb-4 border min-vh-10 transition-all ${
                feedback === 'correct'
                  ? 'border-success bg-success-subtle'
                  : feedback === 'wrong'
                  ? 'border-danger bg-danger-subtle'
                  : 'border-subtle bg-surface'
              }`}
            >
              {Array.from({ length: currentTarget.word.length }).map((_, idx) => {
                const selectedTileId = selectedLetterIds[idx];
                const char = selectedTileId !== undefined ? scrambledLetters.find((l) => l.id === selectedTileId)?.char : '';

                return (
                  <button
                    key={idx}
                    type="button"
                    className="btn btn-dark border border-subtle d-flex align-items-center justify-content-center fw-bold fs-4 p-0 text-white rounded-3 transition-all"
                    style={{
                      width: 44,
                      height: 48,
                      backgroundColor: char ? '#242944' : '#131522',
                      borderColor: char ? '#f5b83d' : '#262e49',
                    }}
                    onClick={() => {
                      if (selectedTileId !== undefined) handleRemoveLetter(selectedTileId);
                    }}
                    disabled={!char || Boolean(feedback)}
                  >
                    {char}
                  </button>
                );
              })}
            </div>

            {/* Scrambled Letter Tiles */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {scrambledLetters.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  className="btn btn-outline-warning fw-bold fs-5 rounded-3 d-flex align-items-center justify-content-center shadow-sm"
                  style={{
                    width: 46,
                    height: 50,
                    opacity: tile.used ? 0.25 : 1,
                    pointerEvents: tile.used ? 'none' : 'auto',
                    backgroundColor: tile.used ? 'transparent' : 'rgba(245, 184, 61, 0.1)',
                  }}
                  onClick={() => handleTileClick(tile.id)}
                  disabled={tile.used || Boolean(feedback)}
                >
                  {tile.char}
                </button>
              ))}
            </div>

            {/* Actions Bar */}
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-2 d-inline-flex align-items-center gap-1"
                onClick={handleClear}
                disabled={selectedLetterIds.length === 0 || Boolean(feedback)}
              >
                <Delete size={14} /> Clear
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-info rounded-pill px-3 py-2"
                onClick={() => setShowHint(true)}
                disabled={showHint || Boolean(feedback)}
              >
                Hint
              </button>
              <button
                type="button"
                className="btn btn-sm btn-warning text-dark fw-semibold rounded-pill px-4 py-2 d-inline-flex align-items-center gap-1"
                onClick={handleCheckWord}
                disabled={selectedLetterIds.length !== currentTarget.word.length || Boolean(feedback)}
              >
                <CheckCircle2 size={16} /> Submit Word
              </button>
            </div>
          </div>
        )}

        {gameState === 'finished' && result && (
          <div className="text-center py-4">
            <div
              className="d-inline-flex align-items-center justify-content-center p-3 rounded-circle mb-3"
              style={{ backgroundColor: 'rgba(245, 184, 61, 0.15)', color: '#f5b83d' }}
            >
              <Trophy size={36} />
            </div>
            <h3 className="text-white fw-bold mb-1">Scramble Solved!</h3>
            <p className="text-gold fw-semibold small mb-4">{result.tier}</p>

            <div className="d-flex justify-content-center gap-4 mb-4">
              <div className="p-3 bg-surface rounded-3 border border-subtle min-w-0" style={{ width: 140 }}>
                <span className="text-secondary small d-block mb-1">Words Solved</span>
                <span className="text-white fw-bold fs-4">{result.solvedCount} / 5</span>
              </div>
              <div className="p-3 bg-surface rounded-3 border border-subtle min-w-0" style={{ width: 140 }}>
                <span className="text-secondary small d-block mb-1">XP Earned</span>
                <span className="text-gold fw-bold fs-4 d-inline-flex align-items-center gap-1">
                  <Zap size={18} /> +{result.xpEarned}
                </span>
              </div>
            </div>

            {result.isNewBest && (
              <div className="badge bg-warning-subtle text-warning mb-4 px-3 py-1 rounded-pill small">
                ★ New Personal Record!
              </div>
            )}

            <div className="d-flex justify-content-center gap-3">
              <button
                type="button"
                className="btn btn-warning fw-semibold text-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
                onClick={startGame}
              >
                <RotateCcw size={16} /> Play Again
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary rounded-pill px-4 py-2"
                onClick={onBack}
              >
                Exit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WordScrambleGame;
