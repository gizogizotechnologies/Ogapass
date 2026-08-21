import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, BookOpen, Users, Video, MessageCircle, User, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { role, notifications } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter(n => !n.read).length;

  if (role === 'employer' || role === 'admin') {
    return null;
  }

  const isApprentice = role === 'apprentice';

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 max-w-md mx-auto shadow-lg">
      <div className="flex items-center justify-around h-16 px-2 relative">
        {/* Tab 1: Dashboard */}
        <button
          onClick={() => navigate(isApprentice ? '/apprentice/dashboard' : '/master/dashboard')}
          className={`flex flex-col items-center justify-center w-14 h-full relative transition ${
            isActive(isApprentice ? '/apprentice/dashboard' : '/master/dashboard')
              ? isApprentice ? 'text-blue-600 font-bold' : 'text-emerald-600 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {isActive(isApprentice ? '/apprentice/dashboard' : '/master/dashboard') && (
            <span className={`absolute top-0 w-8 h-1 rounded-b-full ${isApprentice ? 'bg-blue-600' : 'bg-emerald-600'}`} />
          )}
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Dashboard</span>
        </button>

        {/* Tab 2: Learn (Apprentice) or Apprentices (Master) */}
        {isApprentice ? (
          <button
            onClick={() => navigate('/apprentice/find-master')}
            className={`flex flex-col items-center justify-center w-14 h-full relative transition ${
              isActive('/apprentice/find-master') ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {isActive('/apprentice/find-master') && (
              <span className="absolute top-0 w-8 h-1 rounded-b-full bg-blue-600" />
            )}
            <BookOpen className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">Learn</span>
          </button>
        ) : (
          <button
            onClick={() => navigate('/master/apprentices')}
            className={`flex flex-col items-center justify-center w-14 h-full relative transition ${
              isActive('/master/apprentices') ? 'text-emerald-600 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {isActive('/master/apprentices') && (
              <span className="absolute top-0 w-8 h-1 rounded-b-full bg-emerald-600" />
            )}
            <Users className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">Apprentices</span>
          </button>
        )}

        {/* Center Floating Action Button: Record Work */}
        <div className="relative -top-5">
          <button
            onClick={() => navigate(isApprentice ? '/apprentice/history' : '/master/record-work')}
            className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-float transition transform active:scale-95 ${
              isApprentice 
                ? 'bg-gradient-to-tr from-blue-600 to-blue-500 ring-4 ring-blue-100' 
                : 'bg-gradient-to-tr from-emerald-600 to-teal-500 ring-4 ring-emerald-100'
            }`}
            aria-label="Record Work"
          >
            <Video className="w-6 h-6" />
          </button>
          <span className="block text-center text-[10px] font-bold text-slate-700 mt-1">
            Record Work
          </span>
        </div>

        {/* Tab 4: Messages */}
        <button
          onClick={() => navigate('/apprentice/messages')}
          className={`flex flex-col items-center justify-center w-14 h-full relative transition ${
            isActive('/apprentice/messages') 
              ? isApprentice ? 'text-blue-600 font-bold' : 'text-emerald-600 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {isActive('/apprentice/messages') && (
            <span className={`absolute top-0 w-8 h-1 rounded-b-full ${isApprentice ? 'bg-blue-600' : 'bg-emerald-600'}`} />
          )}
          <div className="relative">
            <MessageCircle className="w-5 h-5 mb-0.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-1 ring-white">
                {unreadCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">Messages</span>
        </button>

        {/* Tab 5: Profile / Passport */}
        <button
          onClick={() => navigate(isApprentice ? '/apprentice/passport' : '/master/profile')}
          className={`flex flex-col items-center justify-center w-14 h-full relative transition ${
            isActive(isApprentice ? '/apprentice/passport' : '/master/profile')
              ? isApprentice ? 'text-blue-600 font-bold' : 'text-emerald-600 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {isActive(isApprentice ? '/apprentice/passport' : '/master/profile') && (
            <span className={`absolute top-0 w-8 h-1 rounded-b-full ${isApprentice ? 'bg-blue-600' : 'bg-emerald-600'}`} />
          )}
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">{isApprentice ? 'Profile' : 'Profile'}</span>
        </button>
      </div>
    </div>
  );
};
