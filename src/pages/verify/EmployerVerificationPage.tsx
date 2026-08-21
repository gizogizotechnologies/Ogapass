import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  HelpCircle, 
  QrCode, 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  CheckCircle2, 
  Award, 
  Star, 
  Briefcase, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Camera, 
  Flashlight, 
  ExternalLink,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../../components/common/BrandLogo';

export const EmployerVerificationPage: React.FC = () => {
  const { passportId } = useParams<{ passportId: string }>();
  const { passport: defaultPassport, getPassportById, showToast } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'verify' | 'history'>('verify');
  const [manualIdInput, setManualIdInput] = useState(passportId || '');
  const [scannerOpen, setScannerOpen] = useState(false);
  const [searchedPassportId, setSearchedPassportId] = useState<string | null>(passportId || null);

  useEffect(() => {
    if (passportId) {
      setSearchedPassportId(passportId);
      setManualIdInput(passportId);
    }
  }, [passportId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualIdInput.trim()) return;
    setSearchedPassportId(manualIdInput.trim());
  };

  // Dynamic passport lookup
  const matchedPassport = searchedPassportId ? getPassportById(searchedPassportId) : undefined;
  const targetPassport = matchedPassport || (searchedPassportId?.toLowerCase() === defaultPassport.passportId.toLowerCase() ? defaultPassport : undefined);
  const isFound = !!targetPassport;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col max-w-lg mx-auto relative pb-16 shadow-2xl">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 pt-6 pb-3 sticky top-0 z-30">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-1.5">
            <BrandLogo size="sm" />
          </div>

          <button
            onClick={() => showToast('Tamper-proof cryptographic validation engine active', 'info')}
            className="text-[11px] font-bold text-blue-600 flex items-center gap-1 hover:underline"
          >
            <HelpCircle className="w-4 h-4" />
            <span>How it works</span>
          </button>
        </div>

        <div className="text-center mt-3">
          <h1 className="text-xl font-black text-slate-900 leading-tight">
            Employer Verification
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Verify an apprentice's Skill Passport to confirm their skills and authenticity.
          </p>
        </div>

        {/* 2 Tabs matching UI */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button
            onClick={() => {
              setActiveTab('verify');
              setSearchedPassportId(null);
            }}
            className={`py-2 px-3 rounded-2xl text-xs font-bold transition border-b-2 ${
              activeTab === 'verify'
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Verify Apprentice
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-2 px-3 rounded-2xl text-xs font-bold transition border-b-2 ${
              activeTab === 'history'
                ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Verification History
          </button>
        </div>
      </header>

      <main className="p-4 space-y-4 flex-1">
        {activeTab === 'verify' && !searchedPassportId && !scannerOpen && (
          <div className="space-y-4 animate-in fade-in">
            {/* Verify an Apprentice Card matching UI */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-4">
              <div>
                <h2 className="text-sm font-black text-slate-900">Verify an Apprentice</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Scan the apprentice's QR code or enter their Skill Passport ID to verify their credentials.
                </p>
              </div>

              {/* 2 Action Cards with OR divider */}
              <div className="grid grid-cols-2 gap-2 relative">
                {/* Scan QR Code */}
                <div
                  onClick={() => setScannerOpen(true)}
                  className="bg-emerald-50/60 border-2 border-emerald-500/40 hover:border-emerald-500 rounded-3xl p-4 flex flex-col items-center text-center cursor-pointer transition active:scale-[0.99]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-2 shadow-inner">
                    <QrCode className="w-6 h-6" />
                  </div>
                  <h3 className="text-xs font-black text-emerald-800">Scan QR Code</h3>
                  <p className="text-[10px] text-slate-500 mt-1 leading-tight">
                    Scan the QR code from the apprentice's Skill Passport
                  </p>
                </div>

                {/* Enter Passport ID */}
                <div
                  onClick={() => {
                    const el = document.getElementById('passport-input');
                    el?.focus();
                  }}
                  className="bg-purple-50/60 border-2 border-purple-500/40 hover:border-purple-500 rounded-3xl p-4 flex flex-col items-center text-center cursor-pointer transition active:scale-[0.99]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-2 shadow-inner">
                    <span className="text-base font-black">ID</span>
                  </div>
                  <h3 className="text-xs font-black text-purple-800">Enter Passport ID</h3>
                  <p className="text-[10px] text-slate-500 mt-1 leading-tight">
                    Enter the Skill Passport ID manually
                  </p>
                </div>
              </div>

              {/* Manual ID Input Form */}
              <form onSubmit={handleSearch} className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-800">
                  Search by Passport ID:
                </label>
                <div className="flex gap-2">
                  <input
                    id="passport-input"
                    type="text"
                    value={manualIdInput}
                    onChange={(e) => setManualIdInput(e.target.value)}
                    placeholder="e.g. OP-PLB-2025-000123"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2.5 text-xs font-bold text-slate-900 uppercase focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-bold shadow-md transition"
                  >
                    Verify
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 pt-1">
                  <span>Try demo ID:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setManualIdInput('OP-PLB-2025-000123');
                      setSearchedPassportId('OP-PLB-2025-000123');
                    }}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    OP-PLB-2025-000123
                  </button>
                </div>
              </form>

              {/* Assurance Banner */}
              <div className="flex items-center gap-3 p-3 bg-blue-50/70 border border-blue-100 rounded-2xl text-xs text-blue-900">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                <p className="text-[11px] leading-snug">
                  Every verification is secure and tamper-proof. You will get real-time verification results.
                </p>
              </div>
            </div>

            {/* "What You'll See" 4-Card Section matching UI */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                What You'll See
              </h3>

              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-1">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-900 text-[11px]">Identity</span>
                  <span className="text-[9px] text-slate-400 leading-tight mt-0.5">Apprentice details & profile</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-900 text-[11px]">Skills & Proof</span>
                  <span className="text-[9px] text-slate-400 leading-tight mt-0.5">Assessed competencies</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-1">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-900 text-[11px]">Experience</span>
                  <span className="text-[9px] text-slate-400 leading-tight mt-0.5">Confirmed work history</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-1">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-900 text-[11px]">Badges</span>
                  <span className="text-[9px] text-slate-400 leading-tight mt-0.5">Master levels</span>
                </div>
              </div>
            </div>

            {/* Recent Verifications list matching UI */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  Recent Verifications
                </h3>
                <span className="text-[11px] font-bold text-blue-600">View all</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { name: 'Aliyu Ibrahim', trade: 'Plumbing Apprentice', verifier: 'ABC Plumbing Ltd.', date: 'May 20, 2025', avatar: defaultPassport.avatarUrl, id: defaultPassport.passportId },
                  { name: 'Zainab Musa', trade: 'Plumbing Apprentice', verifier: 'FixRight Services', date: 'May 18, 2025', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', id: 'OP-PLB-2025-000124' },
                  { name: 'Usman Haruna', trade: 'Electrical Apprentice', verifier: 'LightWorks Ltd.', date: 'May 16, 2025', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', id: 'OP-ELE-2025-000089' }
                ].map((v, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setManualIdInput(v.id);
                      setSearchedPassportId(v.id);
                    }}
                    className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl flex items-center justify-between cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3">
                      <img src={v.avatar} alt={v.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{v.name}</h4>
                        <p className="text-[10px] text-slate-500">{v.trade}</p>
                        <p className="text-[9px] text-emerald-700 font-semibold mt-0.5">Verified by {v.verifier}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Verified
                      </span>
                      <p className="text-[9px] text-slate-400 mt-1">{v.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* QR SCANNER VIEW (QR Verification App Screen.png) */}
        {scannerOpen && (
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xl space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900">Scan Apprentice QR Code</h3>
              <button
                onClick={() => setScannerOpen(false)}
                className="text-xs font-bold text-slate-500 hover:text-slate-800"
              >
                Cancel
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Ask the apprentice to open their Skill Passport and show their QR code.
            </p>

            {/* Viewfinder simulation matching reference */}
            <div className="relative bg-slate-900 rounded-3xl p-8 flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
              {/* Green Corner Brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-emerald-400 rounded-tl-xl" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-emerald-400 rounded-tr-xl" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-emerald-400 rounded-bl-xl" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-emerald-400 rounded-br-xl" />

              {/* Sample QR in scanner */}
              <div 
                onClick={() => {
                  setScannerOpen(false);
                  setSearchedPassportId(defaultPassport.passportId);
                  showToast('QR Code successfully decoded!', 'success');
                }}
                className="p-3 bg-white rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
              >
                <div className="relative">
                  <div className="w-36 h-36 bg-slate-900 rounded-xl flex items-center justify-center p-2">
                    <QrCode className="w-32 h-32 text-white" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-300 mt-4 cursor-pointer hover:text-white">
                <Flashlight className="w-4 h-4 text-amber-400" />
                <span>Tap on code above to scan demo</span>
              </div>
            </div>

            <button
              onClick={() => {
                setScannerOpen(false);
                setSearchedPassportId(defaultPassport.passportId);
              }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl shadow-md transition"
            >
              Simulate Instant QR Scan
            </button>
          </div>
        )}

        {/* VERIFICATION RESULT (Live credential details) */}
        {searchedPassportId && (
          <div className="space-y-4 animate-in fade-in">
            {isFound && targetPassport ? (
              <>
                {/* Result Status Banner */}
                <div className={`p-4 rounded-3xl border-2 flex items-center justify-between shadow-md ${
                  targetPassport.status === 'valid' 
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : targetPassport.status === 'under_review'
                    ? 'bg-amber-50 border-amber-500 text-amber-900'
                    : 'bg-rose-50 border-rose-500 text-rose-900'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm ${
                      targetPassport.status === 'valid' ? 'bg-emerald-600' : targetPassport.status === 'under_review' ? 'bg-amber-600' : 'bg-rose-600'
                    }`}>
                      {targetPassport.status === 'valid' && <ShieldCheck className="w-7 h-7" />}
                      {targetPassport.status === 'under_review' && <ShieldAlert className="w-7 h-7" />}
                      {targetPassport.status === 'revoked' && <ShieldX className="w-7 h-7" />}
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider block">
                        Official Verification Result
                      </span>
                      <h2 className="text-base font-black">
                        {targetPassport.status === 'valid' && 'VALID & OFFICIALLY VERIFIED'}
                        {targetPassport.status === 'under_review' && 'CREDENTIAL UNDER AUDIT REVIEW'}
                        {targetPassport.status === 'revoked' && 'REVOKED / INVALID CREDENTIAL'}
                      </h2>
                    </div>
                  </div>

                  <span className="text-[11px] font-bold text-slate-500 bg-white/80 px-2.5 py-1 rounded-full border">
                    Live Status
                  </span>
                </div>

                {/* Apprentice Verified Profile Card */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                    <img
                      src={targetPassport.avatarUrl}
                      alt={targetPassport.fullName}
                      className="w-18 h-20 rounded-2xl object-cover border-2 border-emerald-500 shadow-md"
                    />

                    <div>
                      <h3 className="text-lg font-black text-slate-900">{targetPassport.fullName}</h3>
                      <p className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full inline-block mt-0.5">
                        🔧 {targetPassport.trade}
                      </p>
                      <p className="text-xs text-blue-600 font-bold mt-1">
                        ID: {targetPassport.passportId}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        📍 {targetPassport.location}
                      </p>
                    </div>
                  </div>

                  {/* Summary Metrics */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
                      <span className="text-[10px] text-slate-500 font-semibold block">Skill Level</span>
                      <span className="text-xs font-black text-blue-700">{targetPassport.skillLevel}</span>
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
                      <span className="text-[10px] text-slate-500 font-semibold block">Assessment Score</span>
                      <span className="text-xs font-black text-emerald-700">{targetPassport.overallScorePercent}%</span>
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
                      <span className="text-[10px] text-slate-500 font-semibold block">Verified Works</span>
                      <span className="text-xs font-black text-slate-900">{targetPassport.verifiedWorksCount} Records</span>
                    </div>
                  </div>

                  {/* Verified Competencies Table */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                      Verified Practical Competencies
                    </h4>

                    <div className="divide-y divide-slate-100">
                      {targetPassport.competencies.map((comp, idx) => (
                        <div key={idx} className="py-2 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 font-bold text-slate-800">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{comp.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400">{comp.workCount} practical jobs</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                              {comp.level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Master & Apprenticeship Details */}
                  <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Master Trainer:</span>
                      <span className="font-bold text-slate-900">{targetPassport.masterName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Training Duration:</span>
                      <span className="font-bold text-slate-900">{targetPassport.totalExperience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Credential Issuing Authority:</span>
                      <span className="font-bold text-blue-600">OgaPass Verified Infrastructure</span>
                    </div>
                  </div>

                  {/* Contact / Hire Worker CTA */}
                  <button
                    onClick={() => showToast(`Contact dispatch sent to ${targetPassport.fullName}`, 'success')}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition active:scale-[0.99]"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Contact / Hire This Worker</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="bg-white border-2 border-rose-200 rounded-3xl p-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center">
                  <ShieldX className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-slate-900">Credential Not Found / Invalid</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  No verified OgaPass Skill Passport matches the ID <span className="font-bold text-slate-800">{searchedPassportId}</span>.
                </p>
                <button
                  onClick={() => setSearchedPassportId(null)}
                  className="py-2.5 px-6 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-2xl"
                >
                  Try Another ID
                </button>
              </div>
            )}

            <button
              onClick={() => setSearchedPassportId(null)}
              className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-2xl hover:bg-slate-50"
            >
              ← Search Another Apprentice
            </button>
          </div>
        )}

        {/* VERIFICATION HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-3 animate-in fade-in">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Employer Verification Log
            </h3>
            <p className="text-xs text-slate-500">
              Audit log of Skill Passports verified by employers & organizations in the last 30 days:
            </p>

            <div className="divide-y divide-slate-100 text-xs pt-2">
              {[
                { time: 'May 20, 2025 • 14:22', worker: 'Aliyu Ibrahim', id: 'OP-PLB-2025-000123', status: 'VALID' },
                { time: 'May 18, 2025 • 11:05', worker: 'Zainab Musa', id: 'OP-PLB-2025-000124', status: 'VALID' },
                { time: 'May 16, 2025 • 09:30', worker: 'Usman Haruna', id: 'OP-ELE-2025-000089', status: 'VALID' },
                { time: 'May 14, 2025 • 16:45', worker: 'Unknown Record', id: 'OP-XXX-2025-999999', status: 'NOT FOUND' }
              ].map((h, i) => (
                <div key={i} className="py-2.5 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900">{h.worker}</p>
                    <p className="text-[10px] text-slate-400">{h.id} • {h.time}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    h.status === 'VALID' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                  }`}>
                    {h.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
