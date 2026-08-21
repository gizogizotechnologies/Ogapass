import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  Users, 
  Video, 
  MessageCircle, 
  User, 
  ShieldCheck, 
  Award, 
  Clock, 
  Bell, 
  LogOut, 
  Search, 
  Plus, 
  QrCode, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X,
  Zap,
  TrendingUp
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../common/BrandLogo';
import { BottomNav } from '../common/BottomNav';

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  hideNav?: boolean;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ 
  children, 
  title, 
  subtitle,
  hideNav = false 
}) => {
  const { 
    role, 
    currentUser, 
    apprentice, 
    currentMaster, 
    passport, 
    notifications, 
    markNotificationAsRead, 
    markAllNotificationsAsRead, 
    logout 
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read);

  const isApprentice = role === 'apprentice';
  const isMaster = role === 'master';

  // Navigation Items
  const navItems = isApprentice ? [
    { label: 'Dashboard', path: '/apprentice/dashboard', icon: Home },
    { label: 'Find Masters', path: '/apprentice/find-master', icon: Users },
    { label: 'Skill Passport', path: '/apprentice/passport', icon: Award, highlight: true },
    { label: 'Work History', path: '/apprentice/history', icon: Clock },
    { label: 'Messages', path: '/apprentice/messages', icon: MessageCircle, badge: unreadNotifs.length },
    { label: 'Employer Verification', path: '/verify', icon: ShieldCheck },
  ] : [
    { label: 'Master Dashboard', path: '/master/dashboard', icon: Home },
    { label: 'My Apprentices', path: '/master/apprentices', icon: Users },
    { label: 'Record Work (Wizard)', path: '/master/record-work', icon: Video, highlight: true },
    { label: 'Workshop Profile', path: '/master/profile', icon: User },
    { label: 'Messages', path: '/apprentice/messages', icon: MessageCircle, badge: unreadNotifs.length },
    { label: 'Employer Verification', path: '/verify', icon: ShieldCheck },
  ];

  if (role === 'admin') {
    navItems.push({ label: 'Admin Console', path: '/admin', icon: ShieldCheck });
  }

  // Fallback user object if not registered yet
  const activeUser = isApprentice 
    ? (apprentice || {
        fullName: currentUser?.fullName || 'Apprentice User',
        avatarUrl: currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        levelName: 'Level 1 Apprentice',
        trade: 'Apprentice'
      })
    : (currentMaster || {
        fullName: currentUser?.fullName || 'Master Artisan',
        avatarUrl: currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        specialistTitle: 'Workshop Master',
        trade: 'Master'
      });

  return (
    <div className="h-screen w-full flex flex-col md:flex-row bg-slate-900 overflow-hidden font-sans select-none antialiased">
      {/* ========================================================
          DESKTOP / TABLET SIDEBAR NAVIGATION (Hidden on mobile)
          ======================================================== */}
      {!hideNav && (
        <aside aria-label="Main Navigation" className="hidden md:flex flex-col w-64 lg:w-72 bg-white border-r border-slate-200/80 h-full z-40 shrink-0 select-none shadow-sm">
          {/* Logo Brand Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <BrandLogo size="md" />
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
              isApprentice ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}>
              {role}
            </span>
          </div>

          {/* User Quick Profile Capsule */}
          <div className="p-4 mx-3 my-2 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200/60 transition flex items-center gap-3">
            <img
              src={activeUser.avatarUrl}
              alt={activeUser.fullName}
              className="w-10 h-10 rounded-xl object-cover border-2 border-white shadow-sm shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-black text-slate-900 truncate">{activeUser.fullName}</h4>
              <p className="text-[10px] text-slate-500 font-semibold truncate">
                {isApprentice ? apprentice.levelName : currentMaster.specialistTitle}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : item.highlight
                      ? 'bg-blue-50 text-blue-700 hover:bg-blue-100/70 border border-blue-200/50'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : item.highlight ? 'text-blue-600' : 'text-slate-500'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && item.badge > 0 ? (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-rose-500 text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer Action */}
          <div className="p-3 border-t border-slate-100 space-y-2">
            {isApprentice ? (
              <button
                onClick={() => navigate('/apprentice/passport')}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md hover:brightness-105 transition"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Show Skill Passport</span>
              </button>
            ) : (
              <button
                onClick={() => navigate('/master/record-work')}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md hover:brightness-105 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Record New Work</span>
              </button>
            )}

            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="w-full py-2 px-3 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>
      )}

      {/* ========================================================
          MAIN APP CANVAS (Desktop Header + Fluid Content Body)
          ======================================================== */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50">
        {/* Desktop Top Header Bar */}
        <header className="hidden md:flex items-center justify-between px-6 py-3.5 bg-white border-b border-slate-200/80 z-30 shrink-0">
          <div>
            <h1 className="text-base font-black text-slate-900 leading-tight">
              {title || (isApprentice ? 'Apprentice Dashboard' : 'Master Workshop Dashboard')}
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              {subtitle || 'Digital Practical Apprenticeship & Verified Skill Passport'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Search */}
            <div className="relative hidden lg:block w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search trades, records, masters..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/30"
              />
            </div>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl relative transition"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 z-50 animate-in fade-in">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-xs font-black text-slate-900">Notifications ({unreadNotifs.length})</span>
                    <button
                      onClick={markAllNotificationsAsRead}
                      className="text-[10px] text-blue-600 font-bold hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto mt-1">
                    {notifications.slice(0, 5).map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markNotificationAsRead(n.id);
                          if (n.actionUrl) navigate(n.actionUrl);
                          setNotifDropdownOpen(false);
                        }}
                        className={`p-2 hover:bg-slate-50 cursor-pointer rounded-xl text-xs space-y-0.5 ${!n.read ? 'bg-blue-50/40' : ''}`}
                      >
                        <p className="font-bold text-slate-900">{n.title}</p>
                        <p className="text-[11px] text-slate-500 line-clamp-2">{n.message}</p>
                        <span className="text-[9px] text-slate-400 block">{n.timeAgo}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Action */}
            <button
              onClick={() => navigate(isApprentice ? '/apprentice/passport' : '/master/record-work')}
              className="py-2 px-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition"
            >
              {isApprentice ? <QrCode className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{isApprentice ? 'My Passport' : 'Record Work'}</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Viewport */}
        <main className="flex-1 overflow-y-auto overscroll-contain bg-slate-50/50">
          <div className="w-full max-w-5xl mx-auto p-0 md:p-6 lg:p-8">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation (< md) */}
        {!hideNav && (
          <div className="md:hidden">
            <BottomNav />
          </div>
        )}
      </div>
    </div>
  );
};
