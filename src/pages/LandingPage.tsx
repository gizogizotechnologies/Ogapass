import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Users, 
  Wrench, 
  QrCode, 
  Star, 
  ChevronRight, 
  Smartphone, 
  Download, 
  Lock, 
  Zap, 
  Building, 
  Compass, 
  Check, 
  Briefcase,
  HelpCircle,
  Menu,
  X,
  ExternalLink,
  Shield,
  FileCheck,
  Flame,
  CheckCheck,
  Search
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useApp } from '../context/AppContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installable, setInstallable] = useState(false);
  const [searchId, setSearchId] = useState('');

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setInstallable(true);
    });
  }, []);

  const handleInstallPWA = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          setInstallable(false);
        }
        setDeferredPrompt(null);
      });
    } else {
      alert('To install OgaPass on your device:\n\n• On Chrome/Android: Tap the three dots menu and select "Install app" or "Add to Home screen".\n• On Safari/iOS: Tap the Share button and select "Add to Home Screen".');
    }
  };

  const handleSearchVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    navigate(`/verify/${searchId.trim()}`);
  };

  const trades = [
    { name: 'Plumbing & Pipefitting', icon: '🔧', desc: 'PPR heat fusion, PVC drainage, sanitary fixtures & bathroom fitting', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { name: 'Electrical Installation', icon: '⚡', desc: 'Conduit wiring, solar inverter installation, panel maintenance', color: 'bg-amber-50 text-amber-800 border-amber-200' },
    { name: 'Automobile Mechanics', icon: '🚗', desc: 'Engine overhaul, computerized diagnostics, brake & suspension repair', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    { name: 'Barbering & Grooming', icon: '✂️', desc: 'Fade transitions, styling, beard sculpturing & sanitation standards', color: 'bg-purple-50 text-purple-800 border-purple-200' },
    { name: 'Tailoring & Bespoke Fashion', icon: '🧵', desc: 'Pattern drafting, agbada & kaftan construction, industrial sewing', color: 'bg-rose-50 text-rose-800 border-rose-200' },
    { name: 'Carpentry & Furniture', icon: '🪚', desc: 'Kitchen cabinetry, roofing timber framework & upholstery finishes', color: 'bg-teal-50 text-teal-800 border-teal-200' },
    { name: 'Welding & Metal Fabrication', icon: '🔥', desc: 'Arc welding, structural gates, burglary proofing & metal joints', color: 'bg-orange-50 text-orange-800 border-orange-200' },
    { name: 'Phone & Hardware Repair', icon: '📱', desc: 'SMD soldering, screen replacement, board level troubleshooting', color: 'bg-indigo-50 text-indigo-800 border-indigo-200' }
  ];

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 overflow-x-hidden flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* ========================================================
          TOP LIGHT HEADER NAVBAR
          ======================================================== */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 w-full shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <BrandLogo size="md" />
            <span className="hidden lg:inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
              Official Skill Passport Standard
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600">
            <a href="#how-it-works" className="hover:text-blue-600 transition">How it Works</a>
            <a href="#pillars" className="hover:text-blue-600 transition">For Stakeholders</a>
            <a href="#verify" className="hover:text-blue-600 transition">Employer Verification</a>
            <a href="#trades" className="hover:text-blue-600 transition">Supported Trades</a>
          </nav>

          {/* Header Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleInstallPWA}
              className="py-2.5 px-3.5 bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5 border border-slate-200 transition"
              title="Install OgaPass App on your device"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Install App</span>
            </button>

            {currentUser ? (
              <button
                onClick={() => navigate(currentUser.role === 'master' ? '/master/dashboard' : '/apprentice/dashboard')}
                className="py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-blue-600/20 transition"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="py-2.5 px-4 text-slate-600 hover:text-slate-900 text-xs font-bold transition"
                >
                  Log In
                </button>
                <button
                  onClick={() => navigate('/choose-role')}
                  className="py-2.5 px-5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-blue-600/25 transition active:scale-95"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={handleInstallPWA}
              className="p-2.5 bg-blue-50 text-blue-700 rounded-xl text-xs font-bold border border-blue-200"
              title="Install App"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-slate-700 hover:text-slate-900 rounded-xl bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-3 shadow-xl animate-in slide-in-from-top-2">
            <nav className="space-y-2 text-xs font-bold text-slate-700">
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block p-2.5 hover:bg-slate-50 rounded-xl">How it Works</a>
              <a href="#pillars" onClick={() => setMobileMenuOpen(false)} className="block p-2.5 hover:bg-slate-50 rounded-xl">For Stakeholders</a>
              <a href="#verify" onClick={() => setMobileMenuOpen(false)} className="block p-2.5 hover:bg-slate-50 rounded-xl">Employer Verification</a>
              <a href="#trades" onClick={() => setMobileMenuOpen(false)} className="block p-2.5 hover:bg-slate-50 rounded-xl">Supported Trades</a>
            </nav>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/login');
                }}
                className="w-full py-3 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold"
              >
                Log In
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/choose-role');
                }}
                className="w-full py-3 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md"
              >
                Get Started Free
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================
          HERO SECTION (Light Theme with Royal Blue Accents)
          ======================================================== */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Soft Background Accents */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>Evidence-Based Apprenticeship Certification</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] text-slate-900">
              Transform Practical Apprenticeship into a <span className="text-blue-600 underline decoration-blue-200 decoration-wavy">Verifiable Skill Passport</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
              OgaPass bridges the gap between hands-on workshop learning and formal industry recognition. We provide apprentices and master artisans with a structured, tamper-proof tool to document on-the-job work, rate competencies, and issue portable digital credentials verifiable by any employer.
            </p>

            {/* Dual Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto py-4 px-7 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-blue-600/25 transition active:scale-95"
              >
                <span>Join as Apprentice</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/master-signup')}
                className="w-full sm:w-auto py-4 px-7 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/25 transition active:scale-95"
              >
                <span>Register Workshop Master</span>
                <Building className="w-4 h-4" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-bold text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>100% Free & Device-Stored</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>2-Party Confirmation Ledger</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>Instant QR Verification</span>
              </div>
            </div>
          </div>

          {/* Right Column: Holographic Skill Passport Card Demo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-3xl p-6 bg-gradient-to-br from-blue-700 via-blue-900 to-slate-950 text-white shadow-2xl space-y-4 relative overflow-hidden border-2 border-white/20">
              {/* Background Wave Graphic */}
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg viewBox="0 0 500 500" preserveAspectRatio="none" className="w-full h-full">
                  <path d="M0,100 C150,200 350,0 500,100 L500,0 L0,0 Z" fill="#ffffff" />
                  <path d="M0,300 C150,400 350,200 500,300 L500,500 L0,500 Z" fill="#10B981" />
                </svg>
              </div>

              <div className="relative z-10 flex items-center justify-between border-b border-white/20 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black text-xs">
                    OP
                  </div>
                  <div>
                    <span className="text-xs font-black tracking-tight block">OgaPass</span>
                    <span className="text-[8px] uppercase tracking-widest text-blue-200 font-bold block">
                      Skill Passport
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  VERIFIED
                </span>
              </div>

              <div className="relative z-10 flex items-center gap-3.5">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                  alt="Apprentice demo"
                  className="w-16 h-20 rounded-2xl object-cover border-2 border-white shadow-md shrink-0"
                />
                <div className="space-y-0.5">
                  <h4 className="text-sm font-black text-white">Aliyu Ibrahim</h4>
                  <p className="text-xs font-bold text-blue-200">Plumbing Apprentice</p>
                  <p className="text-[10px] text-slate-300 font-mono">OP-PLB-2026-000123</p>
                  <div className="flex items-center gap-1 pt-1">
                    <span className="text-[10px] font-bold text-amber-300">★ 4.9 Rating</span>
                    <span className="text-[10px] text-slate-300">• 16 Verified Works</span>
                  </div>
                </div>
              </div>

              {/* Verified Competencies Pill Box */}
              <div className="relative z-10 p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 space-y-1.5 text-[11px]">
                <div className="flex justify-between font-bold">
                  <span>Pipe Installation:</span>
                  <span className="text-emerald-300">Advanced (12 jobs)</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Bathroom Fitting:</span>
                  <span className="text-emerald-300">Proficient (8 jobs)</span>
                </div>
              </div>

              {/* Interactive Quick Verify Action */}
              <div className="relative z-10 p-3 bg-white rounded-2xl flex items-center justify-between text-slate-900 shadow-md">
                <div className="flex items-center gap-2">
                  <QrCode className="w-6 h-6 text-blue-600" />
                  <div>
                    <span className="font-bold text-slate-900 block text-[11px]">Tamper-Proof QR</span>
                    <span className="text-[9px] text-slate-500">Live cryptographic lookup</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/verify')}
                  className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-[10px] transition shadow-xs"
                >
                  Verify Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          FOR STAKEHOLDERS: 3 PILLARS (Apprentice, Master, Employer)
          ======================================================== */}
      <section id="pillars" className="py-20 bg-white border-y border-slate-200/80 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Stakeholder Value</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">Designed for the Entire Informal Ecosystem</h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Aligning apprentices, certified masters, and hiring employers into a unified trust network.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* For Apprentices */}
            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200/80 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">For Apprentices</h3>
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Portable Skill Passport:</strong> Carry verified proof of your practical capabilities anywhere.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Gamified Progression:</strong> Earn XP, level up from Level 1 to Master, and build daily work streaks.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Dispute Protected:</strong> Two-party confirmation ensures you only have authentic work you actually performed.</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/signup')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 pt-2"
              >
                <span>Sign up as Apprentice</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* For Master Artisans */}
            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200/80 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">For Master Artisans</h3>
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Workshop Formalization:</strong> Gain certified assessor badges and showcase workshop reputation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Structured 5-Step Recording:</strong> Document tasks, attach photo evidence, and rate competencies effortlessly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Apprentice Management:</strong> Track all workshop learners, connection codes, and training durations in one place.</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/master-signup')}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 pt-2"
              >
                <span>Register Workshop</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* For Employers & Clients */}
            <div className="bg-slate-50 p-7 rounded-3xl border border-slate-200/80 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">For Employers</h3>
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span><strong>Instant QR Audit:</strong> Scan worker credentials to verify authenticity in real-time.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span><strong>Competency Matrix:</strong> See granular ratings across Technical Skill, Quality, Safety, and Attitude.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span><strong>Zero Fake CVs:</strong> Hire practical workers with backed proof of actual hands-on jobs completed.</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/verify')}
                className="text-xs font-bold text-purple-700 hover:text-purple-800 flex items-center gap-1 pt-2"
              >
                <span>Open Verification Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          HOW IT WORKS: COMPLETE 8-STAGE JOURNEY (PRD Infographic)
          ======================================================== */}
      <section id="how-it-works" className="py-20 bg-slate-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">End-to-End Flow</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">The 8-Stage OgaPass Verification Flow</h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              How hands-on work is transformed into certified, tamper-proof credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { num: '01', title: 'Onboarding & Profile', desc: 'Apprentice and Master register with specific vocational trades.' },
              { num: '02', title: 'Workshop Connection', desc: 'Secure connection formed via Master invitation code or nearby discovery.' },
              { num: '03', title: 'Practical Execution', desc: 'Apprentice performs hands-on tasks under direct master supervision.' },
              { num: '04', title: 'Evidence Documentation', desc: 'Master captures photos, materials, and task parameters.' },
              { num: '05', title: 'Competency Scoring', desc: 'Master rates performance across 5 key industry standards.' },
              { num: '06', title: 'Two-Party Confirmation', desc: 'Apprentice confirms task participation or logs a documented dispute.' },
              { num: '07', title: 'Skill Passport Issuance', desc: 'Credential ledger automatically updates with verified XP & badges.' },
              { num: '08', title: 'Employer Verification', desc: 'Employers scan QR code or search ID to view verified work history.' },
            ].map((stage, idx) => (
              <div key={idx} className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2 hover:border-blue-500/40 transition">
                <span className="text-2xl font-black text-blue-600 block font-mono">{stage.num}</span>
                <h4 className="text-sm font-bold text-slate-900">{stage.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          LIVE EMPLOYER VERIFICATION SEARCH BAR
          ======================================================== */}
      <section id="verify" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Employer Portal</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
          Verify an Apprentice's Skill Passport
        </h2>

        <p className="text-slate-600 text-xs sm:text-sm max-w-lg mx-auto">
          Enter an apprentice's Skill Passport ID or scan their QR code to view their verified competencies and supervisor ratings.
        </p>

        <form onSubmit={handleSearchVerify} className="max-w-md mx-auto flex gap-2">
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Passport ID (e.g. OP-PLB-2026-000123)"
            className="flex-1 bg-white border border-slate-300 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/40 shadow-xs"
          />
          <button
            type="submit"
            className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl shadow-md shadow-blue-600/20 transition shrink-0"
          >
            Verify Now
          </button>
        </form>
      </section>

      {/* ========================================================
          SUPPORTED VOCATIONAL TRADES
          ======================================================== */}
      <section id="trades" className="py-20 bg-white border-t border-slate-200/80 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Vocational Coverage</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">Trades Supported on OgaPass</h2>
            <p className="text-slate-600 text-xs sm:text-sm">Covering key practical craftsmanship sectors across Nigeria.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trades.map((t, idx) => (
              <div key={idx} className="p-5 bg-slate-50 rounded-3xl border border-slate-200/80 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl p-2 bg-white rounded-2xl shadow-xs">{t.icon}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${t.color}`}>
                      Active
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-slate-900">{t.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          PWA APP INSTALL PROMPT BANNER
          ======================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-3 max-w-lg">
            <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-wider">
              Progressive Web App
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              Install OgaPass Directly on Your Phone
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 font-medium">
              Zero app store downloads needed. Save your data directly to device storage and access your Skill Passport anytime.
            </p>
          </div>

          <button
            onClick={handleInstallPWA}
            className="py-4 px-8 bg-white hover:bg-slate-100 text-blue-900 rounded-2xl text-xs font-black flex items-center gap-2 shadow-xl shrink-0 transition active:scale-95"
          >
            <Smartphone className="w-4 h-4 text-blue-600" />
            <span>Install on Home Screen</span>
          </button>
        </div>
      </section>

      {/* ========================================================
          FOOTER (Light & Professional)
          ======================================================== */}
      <footer className="bg-white border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8 w-full text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <BrandLogo size="sm" />
            <p className="text-[11px] text-slate-500 mt-1">
              Transforming practical apprenticeship experience into evidence-based Skill Passports.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 font-bold text-slate-600">
            <a href="#how-it-works" className="hover:text-blue-600">How it Works</a>
            <a href="#pillars" className="hover:text-blue-600">Stakeholders</a>
            <a href="#verify" className="hover:text-blue-600">Verification</a>
            <button onClick={() => navigate('/choose-role')} className="hover:text-blue-600">Sign Up</button>
            <button onClick={() => navigate('/login')} className="hover:text-blue-600">Sign In</button>
          </div>

          <p className="text-[10px] text-slate-400">
            © {new Date().getFullYear()} OgaPass by Gizogizo Technologies Limited. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
