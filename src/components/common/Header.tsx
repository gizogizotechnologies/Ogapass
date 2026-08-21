import React, { useState } from 'react';
import { Menu, Bell, X, Shield, Award, User, LogOut, CheckCircle, RefreshCw } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';

export const Header: React.FC = () => {
  const { role, notifications, markAllNotificationsAsRead, resetAllData, apprentice, currentMaster } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNav = (path: string) => {
    navigate(path);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between shadow-sm">
        {/* Left hamburger */}
        <button
          onClick={() => setDrawerOpen(true)}
          className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          aria-label="Open Menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Center brand logo */}
        <div 
          onClick={() => navigate(role === 'apprentice' ? '/apprentice/dashboard' : role === 'master' ? '/master/dashboard' : '/')}
          className="cursor-pointer flex items-center gap-1.5"
        >
          <BrandLogo size="sm" />
        </div>

        {/* Right notification bell */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 -mr-2 text-slate-700 hover:bg-slate-100 rounded-full transition relative"
            aria-label="Notifications"
          >
            <Bell className="w-6 h-6" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white animate-pulse" />
            )}
          </button>

          {/* Notifications Dropdown Modal */}
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllNotificationsAsRead}
                    className="text-xs text-blue-600 font-semibold hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto space-y-2.5 pr-1">
                {notifications.length === 0 ? (
                  <p className="text-sm text-slate-400 text-center py-6">No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        if (n.actionUrl) {
                          navigate(n.actionUrl);
                          setNotifOpen(false);
                        }
                      }}
                      className={`p-3 rounded-xl transition cursor-pointer ${
                        n.read ? 'bg-slate-50 hover:bg-slate-100' : 'bg-blue-50/70 border border-blue-100 hover:bg-blue-50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className={`mt-0.5 p-1.5 rounded-lg ${
                          n.type === 'work_confirmed' ? 'bg-emerald-100 text-emerald-700' :
                          n.type === 'work_disputed' ? 'bg-rose-100 text-rose-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          <CheckCircle className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-900">{n.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                          <span className="text-[10px] text-slate-400 font-medium mt-1 inline-block">{n.timeAgo}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 text-center">
                <button
                  onClick={() => {
                    navigate('/apprentice/messages');
                    setNotifOpen(false);
                  }}
                  className="text-xs text-blue-600 font-bold hover:text-blue-700"
                >
                  View All Messages & System Alerts →
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Slide-out navigation drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer content */}
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <BrandLogo size="sm" />
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-200/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Current user pill */}
            <div className="p-4 bg-blue-50/60 border-b border-blue-100 flex items-center gap-3">
              <img
                src={role === 'apprentice' ? apprentice.avatarUrl : currentMaster.avatarUrl}
                alt="Avatar"
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {role === 'apprentice' ? apprentice.fullName : currentMaster.fullName}
                </p>
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white uppercase tracking-wider">
                  {role}
                </span>
              </div>
            </div>

            {/* Navigation links */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1.5 text-sm font-semibold text-slate-700">
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold px-3 pt-2">
                Navigation
              </div>

              {role === 'apprentice' && (
                <>
                  <button
                    onClick={() => handleNav('/apprentice/dashboard')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                  >
                    <User className="w-4 h-4 text-blue-600" />
                    Apprentice Dashboard
                  </button>
                  <button
                    onClick={() => handleNav('/apprentice/find-master')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                  >
                    <Award className="w-4 h-4 text-emerald-600" />
                    Connect with a Master
                  </button>
                  <button
                    onClick={() => handleNav('/apprentice/passport')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                  >
                    <Shield className="w-4 h-4 text-blue-700" />
                    My Skill Passport
                  </button>
                  <button
                    onClick={() => handleNav('/apprentice/history')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                  >
                    <CheckCircle className="w-4 h-4 text-purple-600" />
                    Work & Verifications
                  </button>
                </>
              )}

              {role === 'master' && (
                <>
                  <button
                    onClick={() => handleNav('/master/dashboard')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                  >
                    <User className="w-4 h-4 text-emerald-600" />
                    Master Dashboard
                  </button>
                  <button
                    onClick={() => handleNav('/master/record-work')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left text-blue-600 font-bold bg-blue-50/60"
                  >
                    <Award className="w-4 h-4 text-blue-600" />
                    Record Work (5-Step)
                  </button>
                  <button
                    onClick={() => handleNav('/master/apprentices')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    My Apprentices
                  </button>
                </>
              )}

              <div className="pt-4 border-t border-slate-100">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold px-3">
                  Public & Admin
                </div>
                <button
                  onClick={() => handleNav('/verify')}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                >
                  <Shield className="w-4 h-4 text-emerald-600" />
                  Employer QR Verification
                </button>
                <button
                  onClick={() => handleNav('/admin')}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-left"
                >
                  <Shield className="w-4 h-4 text-rose-600" />
                  Platform Admin
                </button>
              </div>
            </div>

            {/* Footer actions */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-2">
              <button
                onClick={() => {
                  resetAllData();
                  setDrawerOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset Demo Data
              </button>
              <button
                onClick={() => handleNav('/')}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                Return to Welcome
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
