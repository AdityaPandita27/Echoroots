import React, { useState, useEffect } from 'react';
import { Monument, QuizQuestion, LanguageCode } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

interface HeritageQuizProps {
  monument: Monument;
  onCompleteQuiz: (monumentId: string, score: number) => void;
  onClose: () => void;
  language?: LanguageCode;
}

export const HeritageQuiz: React.FC<HeritageQuizProps> = ({
  monument,
  onCompleteQuiz,
  onClose,
  language = 'en'
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const t = useTranslation(language);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const questions: QuizQuestion[] = monument.quiz.length ? monument.quiz : [
    {
      id: 'q1',
      question: `Which material was predominantly used in the construction of ${monument.name}?`,
      options: ['White Makrana Marble', 'Red Sandstone', 'Black Granite', 'Terracotta Bricks'],
      correctIndex: 0,
      explanation: `${monument.name} features exquisite stone work sourced from historical royal quarries.`
    },
    {
      id: 'q2',
      question: `In which era was ${monument.name} constructed?`,
      options: [monument.era, 'Ancient Vedic Period', '19th Century British Era', 'Modern Era'],
      correctIndex: 0,
      explanation: `Historical records confirm construction took place during the ${monument.era}.`
    }
  ];

  const currentQ = questions[currentIdx];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);

    if (index === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      onCompleteQuiz(monument.id, score);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t['heritageQuizTitle'] || 'HERITAGE QUIZ'} - ${monument.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-xl p-4 sm:p-8 rounded-[2rem] bg-[#FAF8F4] dark:bg-[#1E1B18] border-2 border-[#C46A4A] shadow-[0_0_50px_rgba(196,106,74,0.3)] text-[#2C2420] dark:text-[#F5EDE4] space-y-6">
        {/* Top Title Bar */}
        <div className="flex justify-between items-center pb-3 border-b border-[#C46A4A]/20">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏆</span>
            <div>
              <h3 className="font-bold text-lg">{t['heritageQuizTitle'] || 'HERITAGE QUIZ'}</h3>
              <div className="text-[10px] font-semibold text-[#C46A4A]">{monument.name}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quiz"
            className="w-8 h-8 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/30 flex items-center justify-center text-xs hover:bg-[#C46A4A] hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {!quizFinished ? (
          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="flex justify-between items-center text-xs font-semibold text-[#C46A4A]">
              <span>{t['questionLabel'] || 'QUESTION'} {currentIdx + 1} {t['ofLabel'] || 'OF'} {questions.length}</span>
              <span>{t['scoreLabel'] || 'SCORE'}: {score}</span>
            </div>

            <div className="w-full h-2 rounded-full bg-[#C46A4A]/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C46A4A] to-[#D4845E] transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <h4 className="text-base sm:text-lg font-bold leading-snug">
              {currentQ.question}
            </h4>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((option, oIdx) => {
                let btnStyle = 'bg-[#FAF8F4] dark:bg-[#2C2420] border-[#C46A4A]/20 text-[#2C2420] dark:text-[#F5EDE4] hover:border-[#C46A4A]';
                if (isAnswered) {
                  if (oIdx === currentQ.correctIndex) {
                    btnStyle = 'bg-[#7A9E7E] border-[#7A9E7E] text-white font-bold';
                  } else if (oIdx === selectedAnswer) {
                    btnStyle = 'bg-rose-800/80 border-rose-500 text-white';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    disabled={isAnswered}
                    className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all duration-280 cursor-pointer ${btnStyle}`}
                  >
                    <span className="mr-2 font-bold">{String.fromCharCode(65 + oIdx)}.</span>
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Explanation & Next */}
            {isAnswered && (
              <div className="p-4 rounded-2xl bg-[#C46A4A]/10 border border-[#7A9E7E]/30 space-y-3 animate-fade-in">
                <div className="text-xs text-[#2C2420]/80 dark:text-[#F5EDE4]/80">
                  💡 <span className="font-bold text-[#7A9E7E]">{t['explanationLabel'] || 'Explanation:'}</span> {currentQ.explanation}
                </div>
                <button
                  onClick={handleNextQuestion}
                  className="w-full er-pill-btn justify-center"
                >
                  {currentIdx < questions.length - 1 ? (t['nextQuestionBtn'] || 'NEXT QUESTION →') : (t['seeFinalResultsBtn'] || 'SEE FINAL RESULTS 🎉')}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Finished Screen */
          <div className="text-center py-6 space-y-4">
            <div className="text-5xl">👑</div>
            <h3 className="text-2xl font-bold">
              {t['quizCompletedTitle'] || 'Quiz Completed!'}
            </h3>
            <div className="text-3xl font-bold text-[#C46A4A]">
              {score} / {questions.length} {t['correctUpper'] || 'CORRECT'}
            </div>
            <p className="text-xs text-[#2C2420]/60 dark:text-[#F5EDE4]/70">
              {t['quizPassedMessage'] || 'Your score and Heritage Master Badge have been added to My Journey!'}
            </p>
            <button
              onClick={onClose}
              className="er-pill-btn-green justify-center mx-auto"
            >
              {t['closeAndReturn'] || 'CLOSE & RETURN TO APP'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
