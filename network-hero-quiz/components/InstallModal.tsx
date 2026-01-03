
import React from 'react';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: 'ios' | 'android' | 'other';
}

const InstallModal: React.FC<InstallModalProps> = ({ isOpen, onClose, platform }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl">
              <span className="text-2xl">📱</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-white text-2xl">&times;</button>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Как установить NetHero</h2>
            <p className="text-xs text-red-500 font-bold bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-100 dark:border-red-900/40">
              ВНИМАНИЕ: Если вы видите это в AI Studio, сначала скопируйте файлы и загрузите их на свой хостинг (напр. Vercel или GitHub)!
            </p>
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed">
              Чтобы приложение работало <b>офлайн</b> и без лишних кнопок браузера:
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl space-y-3">
            {platform === 'ios' ? (
              <>
                <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-slate-200">
                  <span className="flex-shrink-0 w-6 h-6 bg-white dark:bg-slate-700 rounded flex items-center justify-center shadow-sm">1</span>
                  <span>Открой Safari по адресу твоего хостинга</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-slate-200">
                  <span className="flex-shrink-0 w-6 h-6 bg-white dark:bg-slate-700 rounded flex items-center justify-center shadow-sm">2</span>
                  <span>Нажми кнопку <b>«Поделиться»</b> (квадрат со стрелкой вверх)</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-slate-200">
                  <span className="flex-shrink-0 w-6 h-6 bg-white dark:bg-slate-700 rounded flex items-center justify-center shadow-sm">3</span>
                  <span>Выбери <b>«На экран „Домой“»</b></span>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-slate-200">
                <span className="flex-shrink-0 w-6 h-6 bg-white dark:bg-slate-700 rounded flex items-center justify-center shadow-sm">1</span>
                <span>Нажми на <b>три точки</b> и выбери <b>«Установить приложение»</b></span>
              </div>
            )}
          </div>

          <button 
            onClick={onClose}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-500/30"
          >
            Всё понятно!
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallModal;
