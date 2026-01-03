
import React from 'react';
import { Question } from '../types';

interface StudyViewProps {
  questions: Question[];
}

const StudyView: React.FC<StudyViewProps> = ({ questions }) => {
  return (
    <div className="space-y-6">
      {questions.map((q, idx) => (
        <div key={q.id} className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
          <div className="flex items-start space-x-3">
            <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold px-2 py-1 rounded text-xs mt-1">
              Q{idx + 1}
            </span>
            <h3 className="text-lg font-bold text-gray-800 dark:text-slate-200 leading-tight">{q.text}</h3>
          </div>
          
          <div className="mt-4 grid gap-2">
            {q.options.map((opt) => (
              <div 
                key={opt.id}
                className={`p-3 rounded-lg border flex items-center space-x-3 transition-all ${
                  opt.isCorrect 
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 font-medium' 
                    : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 text-gray-600 dark:text-slate-500 opacity-60'
                }`}
              >
                <div className={`w-5 h-5 flex-shrink-0 rounded-full flex items-center justify-center border ${
                  opt.isCorrect 
                    ? 'border-green-500 bg-green-500 text-white' 
                    : 'border-gray-200 dark:border-slate-700'
                }`}>
                  {opt.isCorrect && (
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z"/></svg>
                  )}
                </div>
                <span className="text-sm">{opt.text}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudyView;
