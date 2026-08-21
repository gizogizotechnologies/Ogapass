import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  UserPlus, 
  CheckCircle2, 
  X, 
  Video, 
  Calendar, 
  Award, 
  Users, 
  Share2, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BottomNav } from '../../components/common/BottomNav';

export const MasterApprenticesPage: React.FC = () => {
  const { apprenticeships, acceptConnectionRequest, apprentice, showToast } = useApp();
  const navigate = useNavigate();

  const [inviteModalOpen, setInviteModalOpen] = useState(false);

  const pendingApps = apprenticeships.filter(a => a.status === 'pending');
  const activeApps = apprenticeships.filter(a => a.status === 'active');

  const demoActiveApprentices = [
    {
      id: 'app-1',
      name: apprentice.fullName,
      trade: apprentice.trade,
      level: apprentice.levelName,
      startDate: 'April 12, 2024',
      avatar: apprentice.avatarUrl,
      verifiedRecords: 16
    },
    {
      id: 'app-2',
      name: 'Tunde Johnson',
      trade: 'Plumbing',
      level: 'Apprentice (Level 1)',
      startDate: 'January 10, 2025',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      verifiedRecords: 8
    },
    {
      id: 'app-3',
      name: 'Abbas Musa',
      trade: 'Plumbing',
      level: 'Apprentice (Level 2)',
      startDate: 'March 15, 2024',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
      verifiedRecords: 12
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto relative pb-24 shadow-2xl">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-6 pb-3 sticky top-0 z-30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl font-black text-slate-900 leading-tight">
                My Apprentices
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                Manage your workshop apprentices and connection requests.
              </p>
            </div>
          </div>

          <button
            onClick={() => setInviteModalOpen(true)}
            className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl flex items-center gap-1 text-xs font-bold shadow-sm transition"
          >
            <UserPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Invite</span>
          </button>
        </div>
      </div>

      <main className="p-4 space-y-4 flex-1">
        {/* Pending Requests Section */}
        {pendingApps.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                <span>Pending Connection Requests ({pendingApps.length})</span>
              </h2>
            </div>

            {pendingApps.map((a) => (
              <div
                key={a.id}
                className="bg-amber-50/50 border border-amber-200 rounded-3xl p-4 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={apprentice.avatarUrl}
                      alt={apprentice.fullName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{apprentice.fullName}</h3>
                      <p className="text-xs text-blue-600 font-semibold">{a.trade} Apprentice</p>
                      <p className="text-[10px] text-slate-400">Code: {a.code}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-1 border-t border-amber-200/60">
                  <button
                    onClick={() => acceptConnectionRequest(a.id)}
                    className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept Request</span>
                  </button>
                  <button
                    onClick={() => showToast('Connection request declined', 'info')}
                    className="py-2 px-3 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Active Apprentices */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Active Apprentices ({demoActiveApprentices.length})
            </h2>
            <span className="text-[11px] font-bold text-emerald-700">Workshop Capacity: 80%</span>
          </div>

          <div className="space-y-2.5">
            {demoActiveApprentices.map((app) => (
              <div
                key={app.id}
                className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm hover:shadow-md transition space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={app.avatar}
                      alt={app.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-100 shadow-sm shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-black text-slate-900">{app.name}</h3>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                          {app.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium mt-0.5">
                        🔧 {app.trade}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        📅 Started {app.startDate}
                      </p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="text-slate-500 font-semibold">
                    {app.verifiedRecords} Verified Works Logged
                  </span>

                  <button
                    onClick={() => navigate('/master/record-work')}
                    className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-[11px] flex items-center gap-1 shadow-sm transition"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Record Work</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Invite Modal */}
      {inviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-sm font-black text-slate-900">Invite New Apprentice</h3>
              <button
                onClick={() => setInviteModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Share your master invitation code or link with your workshop apprentice:
            </p>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-400">Your Master Code</span>
              <p className="text-2xl font-black text-blue-600 tracking-wider">OGA-SANI-2025</p>
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText('https://ogapass.ng/join?master=OGA-SANI-2025');
                showToast('Invitation link copied to clipboard!', 'success');
                setInviteModalOpen(false);
              }}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md transition"
            >
              <Share2 className="w-4 h-4" />
              <span>Copy Invite Link</span>
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
