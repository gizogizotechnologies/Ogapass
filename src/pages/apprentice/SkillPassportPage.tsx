import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Share2, 
  Download, 
  ShieldCheck, 
  Award, 
  Star, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Copy,
  Printer
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../../context/AppContext';
import { SkillPassport } from '../../types';

export const SkillPassportPage: React.FC = () => {
  const { passport, apprentice, showToast } = useApp();
  const navigate = useNavigate();

  const [cardSide, setCardSide] = useState<'front' | 'back'>('front');
  const [activeTab, setActiveTab] = useState<'overview' | 'competencies' | 'badges'>('overview');

  const activePassport: SkillPassport = passport || {
    id: 'pass-default',
    passportId: apprentice?.passportId || 'OP-PLB-2026-000123',
    apprenticeId: apprentice?.id || 'apprentice-1',
    fullName: apprentice?.fullName || 'Aliyu Ibrahim',
    avatarUrl: apprentice?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    trade: apprentice?.trade || 'Plumbing Apprentice',
    tradeBadge: apprentice?.trade || 'Plumbing',
    dateOfBirth: 'Jan 15, 2004',
    location: apprentice?.location || 'Jos North, Plateau State',
    memberSince: apprentice?.memberSince || 'Today',
    skillLevel: 'DEVELOPING',
    overallScorePercent: 0,
    starRating: 0,
    verifiedWorksCount: 0,
    assessmentsCompletedCount: 0,
    totalExperience: '1 Month',
    masterName: 'Pending Connection',
    status: 'valid',
    issuedDate: new Date().toLocaleDateString(),
    authorizedSignature: 'OgaPass Credential Authority',
    competencies: [
      { name: 'Workshop Safety & Standards', level: 'Developing', verifiedDate: 'New Account', workCount: 0 }
    ],
    badges: [
      { id: 'b-1', name: 'New Pioneer', description: 'Registered verified OgaPass skill journey', earnedDate: 'Today', iconType: 'shield' }
    ]
  };

  const verificationUrl = `https://ogapass.ng/verify/${activePassport.passportId}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${activePassport.fullName}'s OgaPass Skill Passport`,
        text: `Verify ${activePassport.fullName}'s practical skills on OgaPass:`,
        url: verificationUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(verificationUrl);
      showToast('Passport verification link copied to clipboard!', 'success');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-16 md:pb-6 animate-in fade-in">
      {/* Action Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-900 leading-tight">Official Digital Skill Passport</h2>
            <p className="text-xs text-slate-500 font-medium">Cryptographically verified practical skill credential</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
            title="Download / Print Certificate"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>

          <button
            onClick={handleShare}
            className="py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
            title="Share Passport Link"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: The Physical Skill Passport Card (5 Cols on Desktop) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Card Container */}
          <div className="relative group perspective-1000">
            {/* The Skill Passport Physical Card */}
            <div className="w-full aspect-[1.58/1] min-h-[320px] rounded-3xl p-5 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between border border-blue-400/40 bg-gradient-to-br from-blue-700 via-blue-900 to-slate-950">
              {/* Background Wave Graphic */}
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg viewBox="0 0 500 500" preserveAspectRatio="none" className="w-full h-full">
                  <path d="M0,100 C150,200 350,0 500,100 L500,0 L0,0 Z" fill="#ffffff" />
                  <path d="M0,300 C150,400 350,200 500,300 L500,500 L0,500 Z" fill="#10B981" />
                </svg>
              </div>

              {/* Card Header */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/20 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black text-sm">
                    OP
                  </div>
                  <div>
                    <span className="text-sm font-black tracking-tight block">OgaPass</span>
                    <span className="text-[8px] uppercase tracking-widest text-blue-200 font-bold block">
                      Skill Passport
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" />
                    VERIFIED
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="relative z-10 flex items-center gap-4 my-auto">
                <img
                  src={activePassport.avatarUrl}
                  alt={activePassport.fullName}
                  className="w-20 h-24 rounded-2xl object-cover border-2 border-white shadow-lg shrink-0"
                />

                <div className="min-w-0 space-y-1">
                  <h3 className="text-base font-black truncate">{activePassport.fullName}</h3>
                  <p className="text-xs text-blue-200 font-semibold">{activePassport.trade}</p>
                  
                  <div className="pt-1 text-[10px] text-slate-300 space-y-0.5 font-mono">
                    <p>ID: <span className="text-white font-bold">{activePassport.passportId}</span></p>
                    <p>MASTER: <span className="text-white font-bold truncate">{activePassport.masterName.split(' ')[0]}</span></p>
                    <p>LEVEL: <span className="text-emerald-400 font-bold">{activePassport.skillLevel}</span></p>
                  </div>
                </div>
              </div>

              {/* Card Footer with Live QR Code */}
              <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/20">
                <div className="text-[9px] text-slate-300 space-y-0.5">
                  <p>ISSUED: {activePassport.issuedDate}</p>
                  <p className="text-[8px] text-blue-300">AUTHENTICATED LEDGER</p>
                </div>

                <div className="p-1 bg-white rounded-xl shadow">
                  <QRCodeSVG
                    value={verificationUrl}
                    size={48}
                    level="H"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Direct Link to Public Employer View */}
          <div className="p-4 bg-white rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div className="text-xs">
              <span className="font-bold text-slate-900 block">Public Verification Portal</span>
              <span className="text-[11px] text-slate-500">Live URL for employers to audit</span>
            </div>

            <button
              onClick={() => navigate(`/verify/${activePassport.passportId}`)}
              className="py-2 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-bold flex items-center gap-1 transition"
            >
              <span>Audit View</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Competencies & Ledger Detail (7 Cols on Desktop) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Summary Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm text-center">
              <span className="text-2xl font-black text-blue-600 block">{activePassport.verifiedWorksCount}</span>
              <span className="text-[11px] font-bold text-slate-700">Verified Jobs</span>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm text-center">
              <span className="text-2xl font-black text-emerald-600 block">{activePassport.overallScorePercent}%</span>
              <span className="text-[11px] font-bold text-slate-700">Competency Score</span>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm text-center">
              <span className="text-2xl font-black text-amber-500 block">★ {activePassport.starRating}</span>
              <span className="text-[11px] font-bold text-slate-700">Master Rating</span>
            </div>
          </div>

          {/* Verified Practical Competencies Table */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Verified Practical Competencies ({activePassport.competencies.length})
              </h3>
              <span className="text-[11px] font-bold text-emerald-700">Assessed by Master</span>
            </div>

            <div className="divide-y divide-slate-100">
              {activePassport.competencies.map((comp, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{comp.name}</h4>
                      <p className="text-[10px] text-slate-400">{comp.workCount} practical tasks documented</p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {comp.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Badges and Honors */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Earned Badges & Milestone Credentials
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {activePassport.badges.map((b) => (
                <div key={b.id} className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-2xl flex flex-col items-center text-center space-y-1">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-1">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">{b.name}</h4>
                  <p className="text-[9px] text-slate-500 leading-tight">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
