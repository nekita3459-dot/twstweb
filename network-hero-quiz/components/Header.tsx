
import React, { useState, useEffect } from 'react';
import { QuizMode } from '../types';
import InstallModal from './InstallModal';

interface HeaderProps {
  mode: QuizMode;
  onReset: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ mode, onReset, isDark, onToggleTheme }) => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showInstall, setShowInstall] = useState(false);
  const [isStandalone, setIsStandalone] = useState(true);
  const [platform, setPlatform] = useState<'ios' | 'android' | 'other'>('other');

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Проверка, установлено ли уже приложение
    const checkStandalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone;
    setIsStandalone(!!checkStandalone);

    // Определение платформы
    const ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua)) setPlatform('ios');
    else if (/Android/.test(ua)) setPlatform('android');

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const modeLabels: Record<QuizMode, string> = {
    [QuizMode.STUDY]: "Study Mode",
    [QuizMode.FULL_TEST]: "Full Practice",
    [QuizMode.EXAM]: "Exam Challenge"
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 px-4 sm:px-6 py-4 flex items-center justify-between shadow-sm transition-colors">
        <div className="flex items-center space-x-2">
          <span className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-500">NetHero</span>
          <span className="text-gray-300 dark:text-slate-700">|</span>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-slate-400">{modeLabels[mode]}</span>
            {isOffline && (
              <span className="text-[9px] font-bold text-orange-500 uppercase leading-none">Offline</span>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2 sm:space-x-4">
          {!isStandalone && (
            <button 
              onClick={() => setShowInstall(true)}
              className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 transition-colors"
              title="Install App"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
            </button>
          )}
          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-yellow-400 hover:bg-gray-200 transition-colors"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
          <button 
            onClick={onReset}
            className="text-xs sm:text-sm font-bold text-gray-500 dark:text-slate-400 hover:text-red-500 transition-colors"
          >
            Quit
          </button>
        </div>
      </header>

      <InstallModal 
        isOpen={showInstall} 
        onClose={() => setShowInstall(false)} 
        platform={platform} 
      />
    </>
  );
};

export default Header;