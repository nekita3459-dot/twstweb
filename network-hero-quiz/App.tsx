
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { QuizMode, Question, QuizState } from './types';
import { getFullPool } from './data';
import QuizView from './components/QuizView';
import StudyView from './components/StudyView';
import Header from './components/Header';

const App: React.FC = () => {
  const [mode, setMode] = useState<QuizMode | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    // Проверка режима запуска
    const checkStandalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone;
    setIsStandalone(!!checkStandalone);

    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => setIsDark(prev => !prev), []);

  const startQuiz = useCallback((selectedMode: QuizMode) => {
    let pool = getFullPool();
    
    if (selectedMode === QuizMode.EXAM) {
      pool = [...pool].sort(() => Math.random() - 0.5).slice(0, 40);
    } else if (selectedMode === QuizMode.FULL_TEST) {
      pool = [...pool].sort(() => Math.random() - 0.5);
    }

    if (selectedMode !== QuizMode.STUDY) {
      pool = pool.map(q => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5)
      }));
    }

    setQuestions(pool);
    setMode(selectedMode);
  }, []);

  const reset = useCallback(() => {
    setMode(null);
    setQuestions([]);
  }, []);

  if (!mode) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 transition-colors duration-300 relative">
        <div className="absolute top-4 right-4 flex space-x-2">
           <button 
            onClick={toggleTheme}
            className="p-3 rounded-full bg-white dark:bg-slate-900 shadow-md text-gray-600 dark:text-yellow-400 hover:scale-110 transition-transform"
           >
            {isDark ? '☀️' : '🌙'}
           </button>
        </div>

        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 space-y-6 border border-transparent dark:border-slate-800">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-extrabold text-blue-600 dark:text-blue-500 tracking-tight">NetHero</h1>
            <p className="text-gray-500 dark:text-slate-400 font-medium text-sm">Cisco Networking Exam Prep</p>
          </div>

          {!isStandalone && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/40 p-3 rounded-xl">
              <p className="text-[10px] text-amber-700 dark:text-amber-400 text-center leading-tight">
                Установите приложение через Safari (кнопка «Поделиться»), чтобы оно работало офлайн.
              </p>
            </div>
          )}

          <div className="space-y-4">
            <button
              onClick={() => startQuiz(QuizMode.STUDY)}
              className="w-full py-4 px-6 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors flex items-center justify-between group"
            >
              <span className="flex items-center space-x-3">
                <span className="text-xl">📖</span>
                <span>Study Mode</span>
              </span>
              <span className="text-[10px] font-normal text-blue-500/70 uppercase">Answers On</span>
            </button>

            <button
              onClick={() => startQuiz(QuizMode.FULL_TEST)}
              className="w-full py-4 px-6 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 font-bold rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-colors flex items-center justify-between"
            >
              <span className="flex items-center space-x-3">
                <span className="text-xl">⚡</span>
                <span>Full Practice</span>
              </span>
              <span className="text-[10px] font-normal text-indigo-500/70 uppercase">140 Qs</span>
            </button>

            <button
              onClick={() => startQuiz(QuizMode.EXAM)}
              className="w-full py-4 px-6 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-bold rounded-xl hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors flex items-center justify-between"
            >
              <span className="flex items-center space-x-3">
                <span className="text-xl">🏆</span>
                <span>Exam Mode</span>
              </span>
              <span className="text-[10px] font-normal text-green-500/70 uppercase">40 Qs</span>
            </button>
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
            <p className="text-xs text-center text-gray-400 dark:text-slate-500 italic">
              Works 100% offline once installed.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pb-10 transition-colors duration-300">
      <Header mode={mode} onReset={reset} isDark={isDark} onToggleTheme={toggleTheme} />
      <div className="max-w-4xl mx-auto px-4 mt-6">
        {mode === QuizMode.STUDY ? (
          <StudyView questions={questions} />
        ) : (
          <QuizView questions={questions} onComplete={reset} />
        )}
      </div>
    </div>
  );
};

export default App;
