import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, setRole, showToast } = useApp();
  const [email, setEmail] = useState('aliyu.ibrahim@ogapass.ng');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      if (email.includes('sani') || email.includes('master')) {
        navigate('/master/dashboard');
      } else if (email.includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/apprentice/dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Top */}
      <div className="pt-6 px-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="mt-2 flex flex-col items-center">
          <BrandLogo size="md" />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-4 flex-1 flex flex-col justify-center">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Welcome <span className="text-[#0D50E8]">Back</span>
          </h2>
          <p className="text-slate-600 text-xs mt-1.5 font-medium">
            Sign in to access your Skill Passport and practical work records.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-800">
                Password
              </label>
              <button
                type="button"
                onClick={() => showToast('Password reset link sent to your phone/email', 'info')}
                className="text-[11px] text-blue-600 font-bold hover:underline"
              >
                Forgot?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-10 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quick Demo Credentials helper */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] text-slate-600 space-y-1">
            <span className="font-bold text-slate-900 block">⚡ Quick Demo Accounts:</span>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setEmail('aliyu.ibrahim@ogapass.ng');
                  setPassword('password123');
                }}
                className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-semibold text-[10px]"
              >
                Aliyu (Apprentice)
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail('muhammad.sani@ogapass.ng');
                  setPassword('password123');
                }}
                className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold text-[10px]"
              >
                Sani (Master)
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0D50E8] hover:bg-[#083BB0] active:scale-[0.99] text-white py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition mt-4"
          >
            <span>Sign In</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-xs text-slate-600">
            Don't have an account yet?{' '}
            <button
              onClick={() => navigate('/choose-role')}
              className="text-blue-600 font-bold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>

      {/* Decorative Wave Footer */}
      <div className="h-10 w-full relative">
        <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,40 C150,120 350,-20 500,60 L500,100 L0,100 Z" fill="#0D50E8" />
          <path d="M0,70 C200,130 300,10 500,80 L500,100 L0,100 Z" fill="#10B981" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
};
