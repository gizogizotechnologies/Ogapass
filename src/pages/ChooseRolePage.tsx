import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, BookOpen, Video, Award, Users, CheckCircle2, TrendingUp, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useApp } from '../context/AppContext';

export const ChooseRolePage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useApp();

  const handleSelectRole = (role: 'apprentice' | 'master') => {
    setRole(role);
    if (role === 'apprentice') {
      navigate('/signup');
    } else {
      navigate('/master-signup');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Top Header */}
      <div className="pt-6 px-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          aria-label="Back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="mt-1 flex flex-col items-center">
          <BrandLogo size="md" />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-4 flex-1 flex flex-col justify-center">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Choose Your <span className="text-[#0D50E8]">Role</span>
          </h2>
          <p className="text-slate-600 text-xs mt-1.5 font-medium">
            Select how you want to use OgaPass<br />and get started.
          </p>
        </div>

        {/* Role Cards Container */}
        <div className="space-y-4">
          {/* Card 1: Apprentice */}
          <div
            onClick={() => handleSelectRole('apprentice')}
            className="group relative bg-white border-2 border-blue-600/80 hover:border-blue-600 rounded-3xl p-5 shadow-lg shadow-blue-500/5 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {/* 3D-styled avatar placeholder */}
                <div className="w-16 h-16 rounded-2xl bg-blue-100 border-2 border-blue-200 overflow-hidden shrink-0 shadow-inner flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                    alt="Apprentice Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-black text-blue-600">
                    I'm an Apprentice
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-snug">
                    Learn a skill, work with a master, record your experience and earn your Skill Passport.
                  </p>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-blue-600 shrink-0 mt-2 group-hover:translate-x-1 transition" />
            </div>

            {/* 3 Feature Pills */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
              <div className="flex flex-col items-center">
                <BookOpen className="w-4 h-4 text-blue-600 mb-1" />
                <span className="text-[11px] font-bold text-slate-700">Learn</span>
              </div>
              <div className="flex flex-col items-center border-x border-slate-100">
                <Video className="w-4 h-4 text-blue-600 mb-1" />
                <span className="text-[11px] font-bold text-slate-700">Record</span>
              </div>
              <div className="flex flex-col items-center">
                <Award className="w-4 h-4 text-blue-600 mb-1" />
                <span className="text-[11px] font-bold text-slate-700">Get Certified</span>
              </div>
            </div>
          </div>

          {/* Card 2: Master */}
          <div
            onClick={() => handleSelectRole('master')}
            className="group relative bg-white border-2 border-emerald-600/80 hover:border-emerald-600 rounded-3xl p-5 shadow-lg shadow-emerald-500/5 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {/* 3D-styled master avatar placeholder */}
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 border-2 border-emerald-200 overflow-hidden shrink-0 shadow-inner flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
                    alt="Master Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-black text-emerald-700">
                    I'm a Master
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-snug">
                    Teach a skill, mentor apprentices, verify their work and help them grow.
                  </p>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-emerald-600 shrink-0 mt-2 group-hover:translate-x-1 transition" />
            </div>

            {/* 3 Feature Pills */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
              <div className="flex flex-col items-center">
                <Users className="w-4 h-4 text-emerald-600 mb-1" />
                <span className="text-[11px] font-bold text-slate-700">Mentor</span>
              </div>
              <div className="flex flex-col items-center border-x border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mb-1" />
                <span className="text-[11px] font-bold text-slate-700">Verify</span>
              </div>
              <div className="flex flex-col items-center">
                <TrendingUp className="w-4 h-4 text-emerald-600 mb-1" />
                <span className="text-[11px] font-bold text-slate-700">Grow Together</span>
              </div>
            </div>
          </div>

          {/* Bottom Security Banner */}
          <div className="flex items-center justify-between p-3.5 bg-blue-50/70 border border-blue-100 rounded-2xl">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <p className="text-xs font-black text-slate-900">Safe. Trusted. Verified.</p>
                <p className="text-[11px] text-slate-500">Your skills journey is secure with OgaPass.</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Decorative Wave Footer */}
      <div className="h-12 w-full relative mt-4">
        <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,40 C150,120 350,-20 500,60 L500,100 L0,100 Z" fill="#0D50E8" />
          <path d="M0,70 C200,130 300,10 500,80 L500,100 L0,100 Z" fill="#10B981" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
};
