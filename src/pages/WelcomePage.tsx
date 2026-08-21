import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Scissors, Wrench, Zap, Award, BookOpen } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Top status & logo area */}
      <div className="pt-8 pb-4 px-6 flex flex-col items-center">
        <BrandLogo size="lg" showTagline={true} />
      </div>

      {/* Hero Visual Card matching reference */}
      <div className="px-6 py-2 flex flex-col items-center">
        <div className="relative w-full max-w-xs bg-gradient-to-b from-blue-50/70 to-emerald-50/50 rounded-3xl p-5 border border-blue-100 shadow-xl overflow-hidden">
          {/* Subtle dots background decoration */}
          <div className="absolute top-2 right-2 opacity-20 grid grid-cols-4 gap-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="w-1 h-1 bg-blue-600 rounded-full" />
            ))}
          </div>
          <div className="absolute bottom-2 left-2 opacity-20 grid grid-cols-4 gap-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="w-1 h-1 bg-emerald-600 rounded-full" />
            ))}
          </div>

          {/* Central Mock Phone Card */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100 relative z-10">
            {/* Header with avatar & stars */}
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                <span className="text-sm">OP</span>
              </div>
              <div>
                <div className="w-20 h-2.5 bg-slate-200 rounded-full mb-1" />
                <div className="flex text-amber-400 text-xs">
                  {'★'.repeat(5)}
                </div>
              </div>
            </div>

            {/* Skill Verified Badge */}
            <div className="my-3 py-1 px-3 bg-blue-50 rounded-full border border-blue-100 flex items-center justify-between">
              <span className="text-xs font-bold text-blue-700">Skill Verified</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>

            {/* Trade pills */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800">
                <Scissors className="w-3.5 h-3.5 text-blue-600" />
                <span>Barbering</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800">
                <Wrench className="w-3.5 h-3.5 text-blue-600" />
                <span>Plumbing</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Electrical Work</span>
              </div>
            </div>
          </div>

          {/* Floating Elements: 3D Graduation cap on books & Toolbox simulation */}
          <div className="flex justify-between items-center mt-3 pt-2">
            <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-xl border border-slate-100 shadow-sm text-[11px] font-bold text-slate-700">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>Learn & Master</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg ring-4 ring-white">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Headline & Subtitle matching UI */}
        <div className="text-center mt-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Build your skills.
          </h2>
          <p className="text-slate-600 text-sm mt-1.5 leading-relaxed font-medium">
            Record your experience.<br />
            Prove what you can do.
          </p>
        </div>
      </div>

      {/* Actions matching UI */}
      <div className="px-6 pb-6 pt-2 space-y-3 relative z-10">
        <button
          onClick={() => navigate('/choose-role')}
          className="w-full bg-[#0D50E8] hover:bg-[#083BB0] active:scale-[0.99] text-white py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition duration-150"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={() => navigate('/login')}
          className="w-full bg-white hover:bg-slate-50 active:scale-[0.99] text-[#0D50E8] border-2 border-[#0D50E8]/40 hover:border-[#0D50E8] py-3.5 px-6 rounded-2xl font-bold transition duration-150"
        >
          I already have an account
        </button>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5 pt-2 pb-1">
          <div className="w-6 h-2 bg-[#0D50E8] rounded-full" />
          <div className="w-2 h-2 bg-slate-300 rounded-full" />
          <div className="w-2 h-2 bg-slate-300 rounded-full" />
          <div className="w-2 h-2 bg-slate-300 rounded-full" />
        </div>
      </div>

      {/* Decorative Wave Footer matching UI */}
      <div className="h-12 w-full relative">
        <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,40 C150,120 350,-20 500,60 L500,100 L0,100 Z" fill="#0D50E8" />
          <path d="M0,70 C200,130 300,10 500,80 L500,100 L0,100 Z" fill="#10B981" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
};
