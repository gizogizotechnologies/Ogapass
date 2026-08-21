import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  SlidersHorizontal, 
  Mail, 
  Users, 
  Megaphone, 
  Headphones, 
  CheckCircle2, 
  Star, 
  FileText, 
  ChevronRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BottomNav } from '../../components/common/BottomNav';

export const ApprenticeMessagesPage: React.FC = () => {
  const { notifications, markAllNotificationsAsRead, showToast, apprentice, currentMaster } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'all' | 'messages' | 'notifications'>('all');

  const unreadNotifs = notifications.filter(n => !n.read);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto relative pb-24 shadow-2xl">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-6 pb-3 sticky top-0 z-30">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-slate-900 leading-tight">
            Messages
          </h1>
          <button 
            onClick={() => showToast('Filtered by recent alerts', 'info')}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-full flex items-center gap-1 text-xs font-bold"
          >
            <SlidersHorizontal className="w-4 h-4 text-blue-600" />
            <span>Filter</span>
          </button>
        </div>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          Stay updated with your work, apprentices and system alerts.
        </p>

        {/* 3 Main Tabs matching UI */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>All</span>
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'messages'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>Messages</span>
            <span className="bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">
              3
            </span>
          </button>

          <button
            onClick={() => setActiveTab('notifications')}
            className={`py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'notifications'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>Notifications</span>
            {unreadNotifs.length > 0 && (
              <span className="bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">
                {unreadNotifs.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <main className="p-4 space-y-4 flex-1">
        {/* Quick Actions Grid matching UI */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Quick Message
              </h2>
              <p className="text-[11px] text-slate-400">Start a conversation or send an update</p>
            </div>
            <button 
              onClick={() => showToast('Opening direct messaging hub', 'info')}
              className="text-[11px] font-bold text-blue-600"
            >
              View all
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            <div 
              onClick={() => showToast('New message compose ready', 'info')}
              className="flex flex-col items-center cursor-pointer hover:opacity-80 transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">New Message</span>
            </div>

            <div 
              onClick={() => navigate('/master/apprentices')}
              className="flex flex-col items-center cursor-pointer hover:opacity-80 transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Apprentices</span>
            </div>

            <div 
              onClick={() => showToast('System announcements active', 'info')}
              className="flex flex-col items-center cursor-pointer hover:opacity-80 transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-1">
                <Megaphone className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Announce</span>
            </div>

            <div 
              onClick={() => showToast('OgaPass Support Hotline: support@ogapass.ng', 'info')}
              className="flex flex-col items-center cursor-pointer hover:opacity-80 transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-1">
                <Headphones className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Support</span>
            </div>
          </div>
        </div>

        {/* Unread Conversations matching UI */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Recent Conversations (3)
            </h2>
            <button
              onClick={markAllNotificationsAsRead}
              className="text-[11px] font-bold text-blue-600 hover:underline"
            >
              Mark all as read
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {/* Conversation 1 */}
            <div 
              onClick={() => showToast('Opened conversation with Aliyu Ibrahim', 'info')}
              className="py-3 flex items-start gap-3 cursor-pointer hover:bg-slate-50 rounded-2xl px-2 transition"
            >
              <div className="relative">
                <img
                  src={apprentice.avatarUrl}
                  alt="Avatar"
                  className="w-12 h-12 rounded-full object-cover border border-slate-100"
                />
                <span className="absolute top-0 left-0 w-2.5 h-2.5 bg-blue-600 rounded-full ring-2 ring-white" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-slate-900">{apprentice.fullName}</h3>
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-700">
                      Apprentice
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">10:30 AM</span>
                </div>
                <p className="text-xs font-semibold text-slate-800 mt-0.5">
                  Work Confirmation Feedback
                </p>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  Thank you for the feedback. I will keep practicing the PPR heat fusion joints...
                </p>
              </div>

              <span className="bg-blue-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 self-center">
                2
              </span>
            </div>

            {/* Conversation 2 */}
            <div 
              onClick={() => showToast('Opened client request with Zainab Musa', 'info')}
              className="py-3 flex items-start gap-3 cursor-pointer hover:bg-slate-50 rounded-2xl px-2 transition"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
                  alt="Avatar"
                  className="w-12 h-12 rounded-full object-cover border border-slate-100"
                />
                <span className="absolute top-0 left-0 w-2.5 h-2.5 bg-blue-600 rounded-full ring-2 ring-white" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-slate-900">Zainab Musa</h3>
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700">
                      Client
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">Yesterday</span>
                </div>
                <p className="text-xs font-semibold text-slate-800 mt-0.5">
                  Booking Request – Plumbing Service
                </p>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  Hello, I need help installing a water heater this weekend at Rayfield, Jos...
                </p>
              </div>

              <span className="bg-blue-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 self-center">
                1
              </span>
            </div>

            {/* Conversation 3: System */}
            <div 
              onClick={() => navigate('/apprentice/passport')}
              className="py-3 flex items-start gap-3 cursor-pointer hover:bg-slate-50 rounded-2xl px-2 transition"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-slate-900">OgaPass System</h3>
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-100 text-slate-700">
                      System
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">May 20, 2025</span>
                </div>
                <p className="text-xs font-semibold text-slate-800 mt-0.5">
                  New Badge Earned
                </p>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  Congratulations! You earned the "Rising Talent" badge for your plumbing achievements.
                </p>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 self-center" />
            </div>
          </div>
        </div>

        {/* Notifications Section matching UI */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              System Alerts & Notifications
            </h2>
            <button 
              onClick={markAllNotificationsAsRead}
              className="text-[11px] font-bold text-blue-600 hover:underline"
            >
              View all
            </button>
          </div>

          <div className="space-y-2.5">
            {notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  if (n.actionUrl) navigate(n.actionUrl);
                }}
                className={`p-3 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                  n.read ? 'bg-slate-50 border-slate-100' : 'bg-blue-50/70 border-blue-200'
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${
                  n.type === 'work_confirmed' ? 'bg-emerald-100 text-emerald-700' :
                  n.type === 'work_disputed' ? 'bg-rose-100 text-rose-700' :
                  n.type === 'badge_earned' ? 'bg-amber-100 text-amber-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {n.type === 'work_confirmed' && <CheckCircle2 className="w-4 h-4" />}
                  {n.type === 'work_disputed' && <FileText className="w-4 h-4" />}
                  {n.type === 'badge_earned' && <Award className="w-4 h-4" />}
                  {n.type !== 'work_confirmed' && n.type !== 'work_disputed' && n.type !== 'badge_earned' && (
                    <Megaphone className="w-4 h-4" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-900">{n.title}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">{n.timeAgo}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{n.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};
