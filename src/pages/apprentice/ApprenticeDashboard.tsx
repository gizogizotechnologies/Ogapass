import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Flame, 
  Video, 
  Briefcase, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  Trophy, 
  ShieldCheck,
  Zap,
  Users,
  QrCode,
  ArrowRight
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export const ApprenticeDashboard: React.FC = () => {
  const { apprentice, workRecords, passport, showToast } = useApp();
  const navigate = useNavigate();

  const activeApprentice = apprentice || {
    id: 'app-default',
    fullName: 'Apprentice Learner',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    trade: 'Vocational Trade',
    level: 1,
    levelName: 'Apprentice (Level 1)',
    xp: 0,
    nextLevelXp: 150,
    streakDays: 1,
    passportId: 'OP-NEW-2026-000000'
  };

  const activePassport = passport || {
    passportId: activeApprentice.passportId,
    competencies: [],
    overallScorePercent: 0
  };

  const confirmedWorks = workRecords.filter(w => w.status === 'confirmed');
  const pendingWorks = workRecords.filter(w => w.status === 'pending_confirmation');

  const xpProgressPercent = Math.min(100, Math.round((activeApprentice.xp / activeApprentice.nextLevelXp) * 100));

  const quickActions = [
    { label: 'Watch Video', desc: 'Practical video modules', icon: Video, color: 'bg-emerald-500', path: '/apprentice/dashboard' },
    { label: 'Record Work', desc: 'View work records', icon: Briefcase, color: 'bg-blue-600', path: '/apprentice/history' },
    { label: 'Take Quiz', desc: 'Test trade theory', icon: BookOpen, color: 'bg-purple-600', path: '/apprentice/dashboard' },
    { label: 'Skill Passport', desc: 'Digital QR certificate', icon: Award, color: 'bg-indigo-600', path: '/apprentice/passport' },
  ];

  return (
    <div className="space-y-6 pb-16 md:pb-6 animate-in fade-in">
      {/* Mobile top greeting banner */}
      <div className="md:hidden bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={activeApprentice.avatarUrl}
            alt={activeApprentice.fullName}
            className="w-12 h-12 rounded-full object-cover border-2 border-blue-600 shadow-sm"
          />
          <div>
            <h2 className="text-base font-black text-slate-900 leading-tight">
              Hello, {activeApprentice.fullName.split(' ')[0]} 👋
            </h2>
            <p className="text-xs text-slate-500 font-medium">{activeApprentice.trade} Apprentice</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-50 text-blue-700 border border-blue-200">
          Level {activeApprentice.level}
        </span>
      </div>

      {/* Main Responsive Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT / PRIMARY SECTION (8 Cols on Desktop) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Level & Streak Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Level XP Card (2 cols on sm) */}
            <div className="sm:col-span-2 bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-blue-600">Level {activeApprentice.level}</span>
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                      {activeApprentice.levelName}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Practical Master-Apprentice Track</p>
                </div>
                <span className="text-sm font-black text-slate-900">{xpProgressPercent}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden mb-2">
                <div
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${xpProgressPercent}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[11px] text-slate-500 font-semibold">
                <span>{activeApprentice.xp} XP earned</span>
                <span>{activeApprentice.nextLevelXp - activeApprentice.xp} XP to Level {activeApprentice.level + 1}</span>
              </div>
            </div>

            {/* Streak Card */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-3xl p-5 shadow-sm flex flex-col justify-between text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Flame className="w-6 h-6 text-amber-200 fill-amber-200 animate-bounce" />
                <span className="text-3xl font-black">{activeApprentice.streakDays}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-amber-100">Day Active Streak</p>
                <span className="text-[10px] font-semibold text-amber-200">Daily verification habit</span>
              </div>
            </div>
          </div>

          {/* Pending Confirmations Banner (if any) */}
          {pendingWorks.length > 0 && (
            <div className="bg-amber-50 border-2 border-amber-400 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-black text-amber-900 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
                  <span>Action Required: Master Work Submissions ({pendingWorks.length})</span>
                </div>
                <button
                  onClick={() => navigate('/apprentice/history')}
                  className="text-xs font-bold text-amber-800 hover:underline flex items-center gap-1"
                >
                  <span>Review All</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2">
                {pendingWorks.map((pw) => (
                  <div key={pw.id} className="bg-white p-3.5 rounded-2xl border border-amber-200 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-900">{pw.taskTitle}</h4>
                      <p className="text-[11px] text-slate-500">Master {pw.masterName} • {pw.dateCompleted}</p>
                    </div>
                    <button
                      onClick={() => navigate('/apprentice/history')}
                      className="py-1.5 px-3 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl shadow-sm transition"
                    >
                      Confirm Work
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions Grid */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Apprentice Quick Actions
              </h3>
              <span className="text-[11px] text-slate-400">Essential Workflows</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => navigate(action.path)}
                    className="p-4 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200/60 flex flex-col items-center text-center transition group active:scale-95"
                  >
                    <div className={`w-11 h-11 rounded-2xl ${action.color} text-white flex items-center justify-center mb-2.5 shadow-md group-hover:scale-110 transition`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-xs font-black text-slate-900">{action.label}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">{action.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* My Progress 3-Card Summary */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                My Verified Apprenticeship Progress
              </h3>
              <button
                onClick={() => navigate('/apprentice/passport')}
                className="text-[11px] font-bold text-blue-600 hover:underline"
              >
                View Full Passport
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black">
                  {confirmedWorks.length}
                </div>
                <div>
                  <span className="text-xs font-black text-slate-900 block">Verified Tasks</span>
                  <span className="text-[10px] text-slate-500">Documented jobs</span>
                </div>
              </div>

              <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black">
                  {activePassport.competencies.length}
                </div>
                <div>
                  <span className="text-xs font-black text-slate-900 block">Competencies</span>
                  <span className="text-[10px] text-slate-500">Master-assessed</span>
                </div>
              </div>

              <div className="bg-purple-50/60 border border-purple-100 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black">
                  {activePassport.overallScorePercent}%
                </div>
                <div>
                  <span className="text-xs font-black text-slate-900 block">Master Score</span>
                  <span className="text-[10px] text-slate-500">Quality average</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT / SIDEBAR SECTION (4 Cols on Desktop) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Skill Passport Mini Preview Card */}
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-5 shadow-xl border border-blue-900/50 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-black uppercase tracking-wider">Skill Passport</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-400/30">
                OFFICIAL
              </span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={activeApprentice.avatarUrl}
                alt={activeApprentice.fullName}
                className="w-14 h-16 rounded-2xl object-cover border-2 border-blue-400 shadow-md"
              />
              <div className="min-w-0">
                <h4 className="text-sm font-black text-white truncate">{activeApprentice.fullName}</h4>
                <p className="text-xs font-bold text-blue-400 mt-0.5">{activeApprentice.trade}</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-mono">{activePassport.passportId}</p>
              </div>
            </div>

            {/* Mini QR Code */}
            <div className="p-3 bg-white rounded-2xl flex items-center justify-between text-slate-900">
              <div className="p-1 bg-white rounded-lg">
                <QRCodeSVG
                  value={`https://ogapass.ng/verify/${activePassport.passportId}`}
                  size={60}
                  level="H"
                />
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-semibold">Live Verification</span>
                <span className="text-xs font-black text-emerald-700">Scan to Verify</span>
                <p className="text-[9px] text-slate-500 mt-0.5">Tamper-proof ledger</p>
              </div>
            </div>

            <button
              onClick={() => navigate('/apprentice/passport')}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow transition"
            >
              <span>Open Skill Passport</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Connect With Master Widget */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Find Master Artisans
              </h4>
              <button
                onClick={() => navigate('/apprentice/find-master')}
                className="text-[11px] font-bold text-blue-600 hover:underline"
              >
                Browse all
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Connect with verified elite workshop masters to learn practical skills and earn certified badges.
            </p>

            <button
              onClick={() => navigate('/apprentice/find-master')}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <Users className="w-4 h-4" />
              <span>Discover Verified Masters</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
