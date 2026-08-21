import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ShieldAlert, 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Award, 
  Eye, 
  RotateCcw, 
  XCircle,
  Activity,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../../components/common/BrandLogo';

export const AdminDashboardPage: React.FC = () => {
  const { 
    masters, 
    verifyMasterAdmin, 
    workRecords, 
    resolveDispute, 
    passport, 
    setPassportStatusAdmin, 
    auditLogs, 
    showToast,
    resetAllData
  } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'overview' | 'masters' | 'disputes' | 'passports' | 'audit'>('overview');

  const disputedRecords = workRecords.filter(r => r.status === 'disputed' || r.dispute);
  const unverifiedMasters = masters.filter(m => !m.isVerified);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col max-w-xl mx-auto relative pb-16 shadow-2xl">
      {/* Admin Header */}
      <header className="bg-slate-900 text-white px-4 pt-6 pb-4 sticky top-0 z-30 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 -ml-2 text-slate-300 hover:text-white rounded-full hover:bg-slate-800 transition"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  Admin Console
                </span>
                <span className="text-xs text-slate-400 font-bold">OgaPass Platform Engine</span>
              </div>
              <h1 className="text-lg font-black tracking-tight text-white mt-0.5">
                Trust & Verification Management
              </h1>
            </div>
          </div>

          <button
            onClick={resetAllData}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 text-xs font-semibold flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1.5 mt-4 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'masters', label: `Masters (${unverifiedMasters.length})` },
            { id: 'disputes', label: `Disputes (${disputedRecords.length})` },
            { id: 'passports', label: 'Passports' },
            { id: 'audit', label: 'Audit Trail' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                activeTab === t.id
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="p-4 space-y-4 flex-1">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-4 animate-in fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
                <Users className="w-5 h-5 mx-auto text-blue-600 mb-1" />
                <span className="text-xl font-black text-slate-900 block">52</span>
                <span className="text-[10px] text-slate-500 font-medium">Registered Apprentices</span>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
                <UserCheck className="w-5 h-5 mx-auto text-emerald-600 mb-1" />
                <span className="text-xl font-black text-slate-900 block">{masters.length}</span>
                <span className="text-[10px] text-slate-500 font-medium">Verified Masters</span>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 mx-auto text-purple-600 mb-1" />
                <span className="text-xl font-black text-slate-900 block">{workRecords.length}</span>
                <span className="text-[10px] text-slate-500 font-medium">Recorded Works</span>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
                <AlertTriangle className="w-5 h-5 mx-auto text-rose-600 mb-1" />
                <span className="text-xl font-black text-slate-900 block">{disputedRecords.length}</span>
                <span className="text-[10px] text-slate-500 font-medium">Open Disputes</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                System Health & Integrity
              </h3>
              <p className="text-xs text-slate-600">
                OgaPass trust framework is operating smoothly. All confirmed records adhere to 2-party confirmation and master evidence requirements.
              </p>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setActiveTab('disputes')}
                  className="flex-1 py-2.5 px-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
                >
                  Review Disputes ({disputedRecords.length})
                </button>
                <button
                  onClick={() => setActiveTab('passports')}
                  className="flex-1 py-2.5 px-3 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition"
                >
                  Manage Passports
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MASTERS TAB */}
        {activeTab === 'masters' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 animate-in fade-in">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Master Verification Approvals
            </h3>

            <div className="space-y-3">
              {masters.map((m) => (
                <div key={m.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={m.avatarUrl} alt={m.fullName} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{m.fullName}</h4>
                      <p className="text-[10px] text-blue-600 font-semibold">{m.trade} • {m.experienceYears} Years</p>
                      <p className="text-[10px] text-slate-400">{m.location}</p>
                    </div>
                  </div>

                  <div>
                    {m.isVerified ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>
                    ) : (
                      <button
                        onClick={() => verifyMasterAdmin(m.id)}
                        className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm"
                      >
                        Approve Master
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DISPUTES TAB */}
        {activeTab === 'disputes' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 animate-in fade-in">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Dispute Resolution Center
            </h3>

            {disputedRecords.length === 0 ? (
              <div className="text-center py-10 text-slate-400">
                <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-emerald-500" />
                <p className="text-sm font-bold text-slate-700">No active disputes</p>
                <p className="text-xs text-slate-400 mt-0.5">All work records are in good standing.</p>
              </div>
            ) : (
              disputedRecords.map((r) => (
                <div key={r.id} className="p-4 bg-rose-50/50 border border-rose-200 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-rose-700 block">
                        Record ID: {r.id}
                      </span>
                      <h4 className="text-sm font-black text-slate-900">{r.taskTitle}</h4>
                      <p className="text-xs text-slate-600">
                        Apprentice: <span className="font-bold">{r.apprenticeName}</span> • Master: <span className="font-bold">{r.masterName}</span>
                      </p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-200 text-rose-800">
                      Disputed
                    </span>
                  </div>

                  {r.dispute && (
                    <div className="p-3 bg-white rounded-xl border border-rose-100 text-xs text-slate-700 space-y-1">
                      <p className="font-bold text-rose-900">Reason: {r.dispute.reason}</p>
                      {r.dispute.details && <p className="text-slate-600">"{r.dispute.details}"</p>}
                      <p className="text-[10px] text-slate-400">Filed on {r.dispute.date}</p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => resolveDispute(r.id, 'resolved', 'Admin reviewed and verified authentic work participation.')}
                      className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition"
                    >
                      Resolve & Verify Record
                    </button>
                    <button
                      onClick={() => resolveDispute(r.id, 'rejected', 'Dispute upheld. Record removed from passport.')}
                      className="py-2 px-3 bg-white hover:bg-rose-100 border border-rose-300 text-rose-700 text-xs font-bold rounded-xl"
                    >
                      Uphold Dispute
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* PASSPORTS TAB */}
        {activeTab === 'passports' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 animate-in fade-in">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Passport Credential Controls
            </h3>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-black text-slate-900">{passport.fullName}</h4>
                  <p className="text-xs text-blue-600 font-bold">ID: {passport.passportId}</p>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                  passport.status === 'valid' ? 'bg-emerald-100 text-emerald-800' :
                  passport.status === 'under_review' ? 'bg-amber-100 text-amber-800' :
                  'bg-rose-100 text-rose-800'
                }`}>
                  {passport.status}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200 space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Set Credential Status:</span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setPassportStatusAdmin('valid')}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition ${
                      passport.status === 'valid'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Valid / Verified
                  </button>

                  <button
                    onClick={() => setPassportStatusAdmin('under_review')}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition ${
                      passport.status === 'under_review'
                        ? 'bg-amber-600 text-white shadow'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Under Review
                  </button>

                  <button
                    onClick={() => setPassportStatusAdmin('revoked')}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition ${
                      passport.status === 'revoked'
                        ? 'bg-rose-600 text-white shadow'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Revoke Passport
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AUDIT TRAIL TAB */}
        {activeTab === 'audit' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 animate-in fade-in">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Platform Audit Log Trail
              </h3>
              <span className="text-[10px] text-slate-400">Immutable Log Records</span>
            </div>

            <div className="space-y-2.5 text-xs">
              {auditLogs.map((l) => (
                <div key={l.id} className="p-3 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] font-bold bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded">
                      {l.action}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(l.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-slate-800 font-semibold">{l.details}</p>
                  <p className="text-[10px] text-slate-500">By: {l.performedBy} {l.targetUser ? `→ Target: ${l.targetUser}` : ''}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
