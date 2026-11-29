import React, { useState } from 'react';
import { useXP } from '../../../hooks/useXP';
import { quizQuestionsData } from '../../../data/gamesData';
import { ArrowLeft, CircleCheck, XCircle, RotateCcw, Award, ArrowRight, CircleHelp } from 'lucide-react';
import Badge from '../../common/Badge';

interface BrainQuizGameProps {
  onBack: () => void;
}

export const BrainQuizGame: React.FC<BrainQuizGameProps> = ({ onBack }) => {
  const { recordGameSession, getGameBestScore } = useXP();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [resultData, setResultData] = useState<{
    correctCount: number;
    xpEarned: number;
    tier: string;
    isNewBest: boolean;
    hitDailyCap: boolean;
  } | null>(null);

  const questions = quizQuestionsData;
  const currentQ = questions[currentIndex];
  const personalBest = getGameBestScore('brain-quiz');

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
    setIsAnswerSubmitted(true);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      finishQuiz(score + (selectedOption === currentQ.correctIndex ? 0 : 0));
    }
  };

  const finishQuiz = (finalScore: number) => {
    setIsFinished(true);

    let rawXP: number;
    let tier: string;

    if (finalScore === 5) {
      rawXP = 150;
      tier = 'Perfect Intellect (5/5)';
    } else if (finalScore === 4) {
      rawXP = 120;
      tier = 'High Aptitude (4/5)';
    } else if (finalScore === 3) {
      rawXP = 90;
      tier = 'Good Reasoning (3/5)';
    } else {
      rawXP = 50;
      tier = 'Participant Credit';
    }

    const { xpAwarded, hitDailyCap, isNewBest } = recordGameSession(
      'brain-quiz',
      'Brain Quiz Challenge',
      finalScore,
      rawXP,
      `Answered ${finalScore} of 5 questions correctly. Rated: ${tier}.`
    );

    setResultData({
      correctCount: finalScore,
      xpEarned: xpAwarded,
      tier,
      isNewBest,
      hitDailyCap,
    });
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsFinished(false);
    setResultData(null);
  };

  return (
    <div className="brain-quiz-view veloop-card p-4 p-md-5">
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
          <Badge variant="blue" size="sm">
            Brain Quiz
          </Badge>
          {personalBest > 0 && (
            <span className="badge bg-dark border border-subtle text-secondary small">
              Personal Best: {personalBest}/5
            </span>
          )}
        </div>
      </div>

      {!isFinished ? (
        <div className="max-w-2xl mx-auto">
          {/* Progress Indicator */}
          <div className="d-flex align-items-center justify-content-between text-secondary small mb-2">
            <span>
              Question <strong className="text-white">{currentIndex + 1}</strong> of {questions.length}
            </span>
            <Badge variant="purple" size="sm">
              {currentQ.category}
            </Badge>
          </div>

          <div className="progress progress-dark mb-4" style={{ height: '6px' }}>
            <div
              className="progress-bar bg-gold-gradient"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Box */}
          <div className="p-4 rounded-4 bg-surface border border-subtle mb-4">
            <h4 className="text-white fw-bold mb-0 leading-snug">{currentQ.question}</h4>
          </div>

          {/* 4 Multiple Choice Options */}
          <div className="options-grid d-flex flex-column gap-2 mb-4">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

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
                <button
                  key={idx}
                  type="button"
                  className={`btn text-start p-3 rounded-3 d-flex align-items-center justify-content-between transition-all ${btnClass}`}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswerSubmitted}
                  style={{
                    border: '1px solid',
                    fontSize: '0.9rem',
                    minHeight: '48px',
                  }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <span
                      className="badge bg-dark rounded-circle border border-subtle text-secondary small d-flex align-items-center justify-content-center"
                      style={{ width: '28px', height: '28px' }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isAnswerSubmitted && isCorrect && <CircleCheck size={18} className="text-success flex-shrink-0" />}
                  {isAnswerSubmitted && isSelected && !isCorrect && <XCircle size={18} className="text-danger flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Box on Submit */}
          {isAnswerSubmitted && (
            <div className="p-3 rounded-3 bg-dark border border-subtle mb-4 animate-fade-in">
              <div className="d-flex align-items-center gap-2 mb-1">
                <CircleHelp size={16} className="text-info" />
                <span className="small text-white fw-semibold">Explanation</span>
              </div>
              <p className="text-secondary small mb-0" style={{ fontSize: '0.78rem' }}>
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Next Button */}
          {isAnswerSubmitted && (
            <div className="d-flex justify-content-end">
              <button
                type="button"
                className="btn btn-warning rounded-pill px-4 py-2 text-dark fw-bold d-inline-flex align-items-center gap-2 shadow"
                onClick={handleNextQuestion}
              >
                {currentIndex + 1 === questions.length ? 'View Final Results' : 'Next Question'}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Results View */
        resultData && (
          <div className="p-5 rounded-4 bg-surface border border-warning text-center max-w-lg mx-auto shadow-xl">
            <div className="mb-2 d-flex justify-content-center">
              <Award size={48} className="text-gold animate-bounce" />
            </div>
            <Badge variant="gold" size="md" className="mb-2">
              {resultData.tier}
            </Badge>
            <h3 className="text-white fw-bold mb-1">Quiz Completed!</h3>
            <p className="text-secondary small mb-3">
              You scored <strong className="text-white">{resultData.correctCount}</strong> out of {questions.length} correct.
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
                onClick={restartQuiz}
              >
                <RotateCcw size={16} /> Retake Quiz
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

export default BrainQuizGame;
