
import React, { useState, useCallback, useMemo } from 'react';
import { Question, Option } from '../types';

interface QuizViewProps {
  questions: Question[];
  onComplete: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleOptionToggle = (optionId: string) => {
    if (isAnswerChecked) return;

    if (currentQuestion.isMultiSelect) {
      setSelectedOptions(prev => 
        prev.includes(optionId) 
          ? prev.filter(id => id !== optionId) 
          : [...prev, optionId]
      );
    } else {
      setSelectedOptions([optionId]);
    }
  };

  const checkAnswer = () => {
    const correctIds = currentQuestion.options
      .filter(o => o.isCorrect)
      .map(o => o.id);
    
    const isCorrect = correctIds.length === selectedOptions.length &&
      correctIds.every(id => selectedOptions.includes(id));

    if (isCorrect) setScore(s => s + 1);
    setIsAnswerChecked(true);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptions([]);
      setIsAnswerChecked(false);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-10 text-center space-y-6 border border-gray-100 dark:border-slate-800 transition-colors">
        <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto text-3xl font-extrabold shadow-inner">
          {percentage}%
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-slate-100">Quiz Completed!</h2>
          <p className="text-gray-500 dark:text-slate-400 mt-2 font-medium">
            Excellent effort! You scored {score} out of {questions.length}.
          </p>
        </div>
        <button
          onClick={onComplete}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
        <div className="flex justify-between text-sm font-bold text-gray-400 dark:text-slate-500 mb-4 tracking-wide uppercase">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>Score: {score}</span>
        </div>
        
        <div className="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-8">
          <div 
            className="bg-blue-500 h-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 leading-tight">
          {currentQuestion.text}
        </h2>
        
        {currentQuestion.isMultiSelect && (
          <span className="inline-block mt-3 px-2 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-[10px] font-black rounded uppercase tracking-wider">
            Multiple Choice - Select all that apply
          </span>
        )}

        <div className="mt-8 grid gap-4">
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedOptions.includes(opt.id);
            let bgColor = "bg-white dark:bg-slate-900";
            let borderColor = "border-gray-200 dark:border-slate-800";
            let textColor = "text-gray-700 dark:text-slate-300";

            if (isAnswerChecked) {
              if (opt.isCorrect) {
                bgColor = "bg-green-50 dark:bg-green-900/20";
                borderColor = "border-green-500 dark:border-green-600";
                textColor = "text-green-800 dark:text-green-300";
              } else if (isSelected && !opt.isCorrect) {
                bgColor = "bg-red-50 dark:bg-red-900/20";
                borderColor = "border-red-500 dark:border-red-600";
                textColor = "text-red-800 dark:text-red-300";
              } else {
                bgColor = "bg-gray-50/50 dark:bg-slate-900/50";
                borderColor = "border-gray-100 dark:border-slate-800";
                textColor = "text-gray-400 dark:text-slate-600";
              }
            } else if (isSelected) {
              borderColor = "border-blue-500 dark:border-blue-500";
              bgColor = "bg-blue-50/50 dark:bg-blue-900/10";
              textColor = "text-blue-700 dark:text-blue-300";
            }

            return (
              <button
                key={opt.id}
                disabled={isAnswerChecked}
                onClick={() => handleOptionToggle(opt.id)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between group ${bgColor} ${borderColor} ${textColor} ${!isAnswerChecked ? 'hover:border-blue-300 dark:hover:border-blue-700' : ''}`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-blue-500 border-blue-500 shadow-sm' : 'border-gray-300 dark:border-slate-700'}`}>
                    {isSelected && (
                      <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z"/></svg>
                    )}
                  </div>
                  <span className="font-semibold">{opt.text}</span>
                </div>
                {isAnswerChecked && opt.isCorrect && (
                  <span className="text-green-600 dark:text-green-400 font-black text-[10px] uppercase">✓ Correct</span>
                )}
                {isAnswerChecked && isSelected && !opt.isCorrect && (
                   <span className="text-red-600 dark:text-red-400 font-black text-[10px] uppercase">✕ Incorrect</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex space-x-4">
        {!isAnswerChecked ? (
          <button
            onClick={checkAnswer}
            disabled={selectedOptions.length === 0}
            className={`flex-1 py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-lg ${
              selectedOptions.length > 0 
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200 dark:shadow-none active:scale-95' 
                : 'bg-gray-200 dark:bg-slate-800 text-gray-400 dark:text-slate-600 cursor-not-allowed'
            }`}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="flex-1 py-4 bg-gray-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black uppercase tracking-widest hover:bg-black dark:hover:bg-slate-200 transition-all shadow-xl active:scale-95"
          >
            {currentIndex < questions.length - 1 ? "Next Question" : "See Results"}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizView;
