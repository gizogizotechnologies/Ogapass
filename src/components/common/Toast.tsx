import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-12 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-full max-w-sm px-4 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-2xl shadow-xl text-white text-xs font-semibold backdrop-blur-md border transition-all animate-in fade-in slide-in-from-top-4 duration-200 ${
            t.type === 'success' ? 'bg-emerald-600/95 border-emerald-500 shadow-emerald-900/20' :
            t.type === 'error' ? 'bg-rose-600/95 border-rose-500 shadow-rose-900/20' :
            'bg-blue-600/95 border-blue-500 shadow-blue-900/20'
          }`}
        >
          <div className="flex items-center gap-2.5 flex-1 pr-2">
            {t.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />}
            {t.type === 'error' && <AlertCircle className="w-4 h-4 shrink-0 text-white" />}
            {t.type === 'info' && <Info className="w-4 h-4 shrink-0 text-white" />}
            <span>{t.message}</span>
          </div>
          <button
            onClick={() => removeToast(t.id)}
            className="p-1 text-white/80 hover:text-white rounded-lg hover:bg-white/10"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
