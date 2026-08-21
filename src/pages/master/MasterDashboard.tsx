import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Users, 
  CheckCircle2, 
  Star, 
  DollarSign, 
  UserPlus, 
  Video, 
  TrendingUp, 
  MoreHorizontal, 
  Clock, 
  ChevronRight, 
  ShieldCheck, 
  Award,
  Wallet,
  ArrowRight,
  Plus
} from 'lucide-react';

export const MasterDashboard: React.FC = () => {
  const { currentMaster, workRecords, apprenticeships, showToast } = useApp();
  const navigate = useNavigate();

  const activeMaster = currentMaster || {
    id: 'master-default',
    fullName: 'Master Artisan',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    specialistTitle: 'Workshop Master',
    workshopName: 'Artisan Workshop',
    location: 'Plateau State, Nigeria',
    tier: 'Senior',
    earnings: 0,
    worksVerifiedCount: 0,
    experienceYears: 5
  };

  const pendingCount = apprenticeships.filter(a => a.status === 'pending').length;
  const activeCount = apprenticeships.filter(a => a.status === 'active').length;

  return (
    <div className="space-y-6 pb-16 md:pb-6 animate-in fade-in">
      {/* Top Banner Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Master Profile Capsule */}
        <div className="md:col-span-2 bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={activeMaster.avatarUrl}
                alt={activeMaster.fullName}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500 shadow-md ring-4 ring-emerald-50"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-500 font-semibold block">Workshop Master</span>
              <h2 className="text-lg font-black text-slate-900 leading-tight">{activeMaster.fullName}</h2>
              <p className="text-xs text-emerald-700 font-bold mt-0.5">
                🔧 {activeMaster.specialistTitle} • {activeMaster.workshopName || 'Sani Sanitary Works'}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">📍 {activeMaster.location}</p>
            </div>
          </div>

          <div className="hidden sm:flex flex-col items-end">
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black rounded-full">
              {activeMaster.tier} Tier
            </span>
            <span className="text-[10px] text-slate-400 mt-1">Top 10% Rated Masters</span>
          </div>
        </div>

        {/* Master Earnings Card */}
        <div className="bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-950 text-white rounded-3xl p-5 shadow-lg flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">
              Earnings Balance
            </span>
            <Wallet className="w-5 h-5 text-emerald-300" />
          </div>

          <div className="my-2">
            <p className="text-2xl font-black text-white">₦{activeMaster.earnings.toLocaleString()}.00</p>
            <span className="text-[10px] text-emerald-200">Verified apprentice assessment payout</span>
          </div>

          <button
            onClick={() => showToast('Master earnings breakdown dashboard active', 'info')}
            className="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1 hover:underline"
          >
            <span>Payout History</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Overview Metrics & Recent Works (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <Users className="w-5 h-5 mx-auto text-blue-600 mb-1" />
              <span className="text-xl font-black text-slate-900 block">{activeCount}</span>
              <span className="text-[10px] font-bold text-slate-500">Active Learners</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <CheckCircle2 className="w-5 h-5 mx-auto text-emerald-600 mb-1" />
              <span className="text-xl font-black text-slate-900 block">{activeMaster.worksVerifiedCount}</span>
              <span className="text-[10px] font-bold text-slate-500">Works Verified</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <Star className="w-5 h-5 mx-auto text-amber-500 mb-1" />
              <span className="text-xl font-black text-slate-900 block">5.0 ★</span>
              <span className="text-[10px] font-bold text-slate-500">Master Rating</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <Award className="w-5 h-5 mx-auto text-purple-600 mb-1" />
              <span className="text-xl font-black text-slate-900 block">{activeMaster.experienceYears} Yrs</span>
              <span className="text-[10px] font-bold text-slate-500">Experience</span>
            </div>
          </div>

          {/* Recent Work Records Logged */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  Recent Work Records Logged
                </h3>
                <p className="text-xs text-slate-500">Practical tasks recorded for apprentice skill passports</p>
              </div>

              <button
                onClick={() => navigate('/master/record-work')}
                className="py-2 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Record Work</span>
              </button>
            </div>

            <div className="space-y-3">
              {workRecords.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  className="p-4 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200/60 transition flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={r.photos[0]}
                      alt={r.taskTitle}
                      className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <h4 className="text-xs font-black text-slate-900">{r.taskTitle}</h4>
                      <p className="text-[11px] text-blue-600 font-semibold">
                        👤 Apprentice: {r.apprenticeName} ({r.role})
                      </p>
                      <p className="text-[10px] text-slate-400">📅 {r.dateCompleted} • 📍 {r.location}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                    r.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                    r.status === 'disputed' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {r.status === 'confirmed' ? 'Confirmed' : r.status === 'disputed' ? 'Disputed' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Apprentices & Quick Actions (4 Cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Active Apprentices Capsule */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                My Apprentices ({activeCount + 2})
              </h3>
              <button
                onClick={() => navigate('/master/apprentices')}
                className="text-[11px] font-bold text-blue-600 hover:underline"
              >
                View all
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Aliyu Ibrahim', level: 'Level 2 Apprentice', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', status: 'Active' },
                { name: 'Tunde Johnson', level: 'Level 1 Apprentice', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', status: 'Active' },
                { name: 'Abbas Musa', level: 'Level 2 Apprentice', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80', status: 'Active' }
              ].map((app, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img src={app.avatar} alt={app.name} className="w-9 h-9 rounded-full object-cover border" />
                    <div>
                      <h5 className="text-xs font-bold text-slate-900">{app.name}</h5>
                      <p className="text-[10px] text-slate-500">{app.level}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate('/master/record-work')}
                    className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-xs font-bold transition"
                    title="Record work for this apprentice"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/master/apprentices')}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Invite New Apprentice</span>
            </button>
          </div>

          {/* Verification Assurance Card */}
          <div className="bg-blue-50/70 border border-blue-100 rounded-3xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-bold text-xs">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>OgaPass Verification Standard</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Every practical work task you log contributes directly to an official, cryptographically verified digital Skill Passport recognized by employers across Nigeria.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
