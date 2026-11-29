import React, { useState } from 'react';
import { useXP } from '../../../hooks/useXP';
import { sequencePuzzlesData } from '../../../data/gamesData';
import { ArrowLeft, CircleCheck, XCircle, RotateCcw, Award, ArrowRight, Lightbulb } from 'lucide-react';
import Badge from '../../common/Badge';

interface NumberSequenceGameProps {
  onBack: () => void;
}

export const NumberSequenceGame: React.FC<NumberSequenceGameProps> = ({ onBack }) => {
  const { recordGameSession, getGameBestScore } = useXP();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [resultData, setResultData] = useState<{
    correctCount: number;
    xpEarned: number;
    tier: string;
    isNewBest: boolean;
    hitDailyCap: boolean;
  } | null>(null);

  const puzzles = sequencePuzzlesData;
  const currentPuzzle = puzzles[currentIndex];
  const personalBest = getGameBestScore('number-sequence');

  const handleSelectOption = (val: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(val);
    setIsAnswerSubmitted(true);

    if (val === currentPuzzle.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextStage = () => {
    if (currentIndex + 1 < puzzles.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
      setShowHint(false);
    } else {
      finishGame(score);
    }
  };

  const finishGame = (finalScore: number) => {
    setIsFinished(true);

    let rawXP: number;
    let tier: string;

    if (finalScore === 5) {
      rawXP = 140;
      tier = 'Apex Pattern Analyst (5/5)';
    } else if (finalScore === 4) {
      rawXP = 110;
      tier = 'Pattern Adept (4/5)';
    } else if (finalScore === 3) {
      rawXP = 80;
      tier = 'Logical Thinker (3/5)';
    } else {
      rawXP = 50;
      tier = 'Explorer Credit';
    }

    const { xpAwarded, hitDailyCap, isNewBest } = recordGameSession(
      'number-sequence',
      'Number Sequence Challenge',
      finalScore,
      rawXP,
      `Decoded ${finalScore} of 5 mathematical sequences. Rated: ${tier}.`
    );

    setResultData({
      correctCount: finalScore,
      xpEarned: xpAwarded,
      tier,
      isNewBest,
      hitDailyCap,
    });
  };

  const restartAll = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setShowHint(false);
    setScore(0);
    setIsFinished(false);
    setResultData(null);
  };

  return (
    <div className="number-sequence-view veloop-card p-4 p-md-5">
      {/* Header controls */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary rounded-pill d-inline-flex align-items-center gap-2"
          onClick={onBack}
        >
          <ArrowLeft size={16} /> Back to Games Center
        </button>

        <div className="d-flex align-items-center gap-2">
          <Badge variant="gold" size="sm">
            Number Sequence
          </Badge>
          {personalBest > 0 && (
            <span className="badge bg-dark border border-subtle text-secondary small">
              Personal Best: {personalBest}/5
            </span>
          )}
        </div>
      </div>

      {!isFinished ? (
        <div className="max-w-xl mx-auto">
          {/* Progress Indicator */}
          <div className="d-flex align-items-center justify-content-between text-secondary small mb-2">
            <span>
              Stage <strong className="text-white">{currentIndex + 1}</strong> of {puzzles.length}
            </span>
            <span className="badge bg-dark border border-subtle text-secondary small">
              Difficulty: Level {currentIndex + 1}
            </span>
          </div>

          <div className="progress progress-dark mb-4" style={{ height: '6px' }}>
            <div
              className="progress-bar bg-gold-gradient"
              style={{ width: `${((currentIndex + 1) / puzzles.length) * 100}%` }}
            />
          </div>

          {/* Sequence Display Card */}
          <div className="p-4 p-md-5 rounded-4 bg-surface border border-subtle text-center mb-4 shadow-sm">
            <span className="text-muted small text-uppercase tracking-wider d-block mb-2" style={{ fontSize: '0.72rem' }}>
              Identify the missing number
            </span>
            <div className="display-4 fw-bold text-white tracking-wide mb-2">
              {currentPuzzle.sequenceDisplay}
            </div>
            {!isAnswerSubmitted && (
              <button
                type="button"
                className="btn btn-sm btn-link text-secondary text-decoration-none small py-0 d-inline-flex align-items-center gap-1"
                onClick={() => setShowHint(!showHint)}
              >
                <Lightbulb size={14} className="text-gold" /> {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
            )}
            {showHint && !isAnswerSubmitted && (
              <p className="text-gold small mt-2 mb-0 animate-fade-in" style={{ fontSize: '0.76rem' }}>
                💡 {currentPuzzle.hint}
              </p>
            )}
          </div>

          {/* 4 Candidate Options */}
          <div className="row g-3 mb-4">
            {currentPuzzle.options.map((optionVal, idx) => {
              const isSelected = selectedAnswer === optionVal;
              const isCorrect = optionVal === currentPuzzle.correctAnswer;

              let btnClass = 'bg-surface border-subtle text-white';
              if (isAnswerSubmitted) {
                if (isCorrect) {
                  btnClass = 'bg-success-subtle border-success text-success fw-bold';
                } else if (isSelected) {
                  btnClass = 'bg-danger-subtle border-danger text-danger';
                } else {
                  btnClass = 'bg-dark border-subtle text-muted opacity-50';
                }
              } else if (isSelected) {
                btnClass = 'border-warning text-gold';
              }

              return (
                <div key={idx} className="col-6">
                  <button
                    type="button"
                    className={`btn w-100 p-3 rounded-3 text-center transition-all ${btnClass}`}
                    onClick={() => handleSelectOption(optionVal)}
                    disabled={isAnswerSubmitted}
                    style={{
                      border: '1px solid',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      minHeight: '56px',
                    }}
                  >
                    {optionVal}
                    {isAnswerSubmitted && isCorrect && <CircleCheck size={16} className="text-success ms-2 inline-block" />}
                    {isAnswerSubmitted && isSelected && !isCorrect && <XCircle size={16} className="text-danger ms-2 inline-block" />}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Pattern Explanation on Submission */}
          {isAnswerSubmitted && (
            <div className="p-3 rounded-3 bg-dark border border-subtle mb-4 animate-fade-in">
              <span className="small text-white fw-semibold d-block mb-1">
                {selectedAnswer === currentPuzzle.correctAnswer ? '✓ Correct Pattern!' : 'Pattern Explanation:'}
              </span>
              <p className="text-secondary small mb-0" style={{ fontSize: '0.78rem' }}>
                {currentPuzzle.explanation}
              </p>
            </div>
          )}

          {/* Next Button */}
          {isAnswerSubmitted && (
            <div className="d-flex justify-content-end">
              <button
                type="button"
                className="btn btn-warning rounded-pill px-4 py-2 text-dark fw-bold d-inline-flex align-items-center gap-2 shadow"
                onClick={handleNextStage}
              >
                {currentIndex + 1 === puzzles.length ? 'View Final Results' : 'Next Sequence Stage'}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Final Results */
        resultData && (
          <div className="p-5 rounded-4 bg-surface border border-warning text-center max-w-lg mx-auto shadow-xl">
            <div className="mb-2 d-flex justify-content-center">
              <Award size={48} className="text-gold animate-bounce" />
            </div>
            <Badge variant="gold" size="md" className="mb-2">
              {resultData.tier}
            </Badge>
            <h3 className="text-white fw-bold mb-1">Patterns Completed!</h3>
            <p className="text-secondary small mb-3">
              You decoded <strong className="text-white">{resultData.correctCount}</strong> out of {puzzles.length} sequences correctly.
            </p>

            <div className="p-3 rounded-3 bg-dark border border-subtle mb-4">
              <span className="text-muted small d-block">PROTOTYPE XP REWARD</span>
              <span className="h3 mb-0 text-gold fw-bold">+{resultData.xpEarned} XP</span>
              {resultData.hitDailyCap && (
                <span className="badge bg-warning text-dark small mt-2 d-block">
                  Daily Game XP Cap Reached (500/500 XP)
                </span>
              )}
            </div>

            <div className="d-flex gap-2 justify-content-center">
              <button
                type="button"
                className="btn btn-warning rounded-pill px-4 text-dark fw-bold d-inline-flex align-items-center gap-2"
                onClick={restartAll}
              >
                <RotateCcw size={16} /> Play Again
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary rounded-pill px-4"
                onClick={onBack}
              >
                Games Center
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default NumberSequenceGame;
