import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Lock, Eye, EyeOff, Check, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useApp } from '../context/AppContext';

export const ApprenticeSignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { registerApprentice, showToast } = useApp();

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('Aliyu Ibrahim');
  const [email, setEmail] = useState('aliyu.ibrahim@ogapass.ng');
  const [phone, setPhone] = useState('8031234567');
  const [password, setPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('password123');
  const [agreed, setAgreed] = useState(true);

  // Step 2 & 3 state
  const [selectedTrade, setSelectedTrade] = useState('Plumbing');
  const [location, setLocation] = useState('Jos North, Plateau State');

  const trades = [
    'Plumbing',
    'Electrical Work',
    'Barbering',
    'Tailoring',
    'Automobile Mechanics',
    'Carpentry & Furniture',
    'Welding & Fabrication',
    'Phone Repair'
  ];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!fullName || !email || !phone) {
        showToast('Please fill in all account fields', 'error');
        return;
      }
      if (!agreed) {
        showToast('Please agree to the Terms of Service', 'error');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else {
      // Final Complete registration with live user account
      registerApprentice({
        fullName,
        email,
        phone: `+234 ${phone}`,
        password,
        trade: selectedTrade,
        location
      });
      showToast('Live OgaPass account created successfully! Welcome.', 'success');
      navigate('/apprentice/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Top Bar */}
      <div className="pt-6 px-6">
        <button
          onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}
          className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          aria-label="Back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="mt-1 flex flex-col items-center">
          <BrandLogo size="sm" />
        </div>

        {/* 4-Step Progress Indicator matching UI */}
        <div className="mt-6 flex items-center justify-between relative px-2">
          {/* Connector Line */}
          <div className="absolute top-4 left-6 right-6 h-0.5 bg-slate-200 -z-0" />
          
          {[
            { num: 1, label: 'Account' },
            { num: 2, label: 'Profile' },
            { num: 3, label: 'Skills' },
            { num: 4, label: 'Review' }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center relative z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === s.num
                    ? 'bg-[#0D50E8] text-white ring-4 ring-blue-100'
                    : step > s.num
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {step > s.num ? <Check className="w-4 h-4" /> : s.num}
              </div>
              <span className={`text-[10px] font-bold mt-1 ${step === s.num ? 'text-[#0D50E8]' : 'text-slate-500'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 py-4 flex-1">
        <div className="text-center my-4">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Apprentice <span className="text-[#0D50E8]">Sign Up</span>
          </h2>
          <p className="text-slate-600 text-xs mt-1 font-medium">
            Create your account to start your skills journey.
          </p>
        </div>

        <form onSubmit={handleNext} className="space-y-3.5">
          {step === 1 && (
            <>
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40 focus:border-blue-600 transition"
                    required
                  />
                </div>
              </div>

              {/* Email Address */}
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
                    placeholder="Enter your email address"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40 focus:border-blue-600 transition"
                    required
                  />
                </div>
              </div>

              {/* Phone Number with Nigerian prefix */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Phone Number
                </label>
                <div className="flex rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden focus-within:ring-2 focus-within:ring-blue-600/40 focus-within:border-blue-600 focus-within:bg-white transition">
                  <div className="flex items-center gap-1.5 px-3 py-3 bg-slate-100 border-r border-slate-200 text-xs font-bold text-slate-700">
                    <span className="text-sm">🇳🇬</span>
                    <span>+234</span>
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full py-3 px-3 bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-10 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40 focus:border-blue-600 transition"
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

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-10 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40 focus:border-blue-600 transition"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                />
                <label htmlFor="terms" className="text-[11px] text-slate-600">
                  I agree to the <span className="text-blue-600 font-bold">Terms of Service</span> and <span className="text-blue-600 font-bold">Privacy Policy</span>
                </label>
              </div>
            </>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Your Location / State
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Jos North, Plateau State"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Primary Trade / Skill
                </label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {trades.map((t) => (
                    <div
                      key={t}
                      onClick={() => setSelectedTrade(t)}
                      className={`p-3 rounded-2xl border text-xs font-bold cursor-pointer text-center transition ${
                        selectedTrade === t
                          ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl text-xs text-slate-700 space-y-2">
                <p className="font-bold text-blue-900">Your Trade: {selectedTrade}</p>
                <p>Select specialized sub-skills you are learning:</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Pipe Installation', 'Leak Detection', 'Bathroom Fitting', 'Water Heaters', 'Drainage'].map((s) => (
                    <span key={s} className="px-3 py-1 bg-white border border-blue-200 text-blue-800 rounded-full font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-xs text-emerald-800">
                <p className="font-bold mb-1">✓ No Master Required Yet</p>
                <p>You can create your profile today and connect with an approved master at any time.</p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-3">
              <h3 className="text-sm font-black text-slate-900 border-b border-slate-200 pb-2">
                Review Profile Information
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Name:</span>
                  <span className="font-bold text-slate-900">{fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span className="font-bold text-slate-900">{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span className="font-bold text-slate-900">+234 {phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Trade:</span>
                  <span className="font-bold text-blue-600">{selectedTrade}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Location:</span>
                  <span className="font-bold text-slate-900">{location}</span>
                </div>
              </div>
            </div>
          )}

          {/* Continue Button matching UI */}
          <button
            type="submit"
            className="w-full bg-[#0D50E8] hover:bg-[#083BB0] active:scale-[0.99] text-white py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition mt-4"
          >
            <span>{step === 4 ? 'Complete Sign Up' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {step === 1 && (
          <>
            {/* Divider */}
            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <span className="relative bg-white px-3 text-[10px] uppercase font-bold tracking-wider text-slate-400">
                OR SIGN UP WITH
              </span>
            </div>

            {/* Social Buttons matching UI */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => showToast('Google authentication demo ready', 'info')}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <span className="text-red-500 font-bold">G</span>
                <span>Google</span>
              </button>

              <button
                type="button"
                onClick={() => showToast('Facebook authentication demo ready', 'info')}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <span className="text-blue-600 font-bold">f</span>
                <span>Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => showToast('Apple authentication demo ready', 'info')}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <span className="font-bold"></span>
                <span>Apple</span>
              </button>
            </div>

            {/* Sign In link */}
            <div className="text-center mt-4">
              <p className="text-xs text-slate-600">
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Sign In
                </button>
              </p>
            </div>
          </>
        )}
      </div>

      {/* Decorative Wave Footer */}
      <div className="h-10 w-full relative mt-2">
        <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,40 C150,120 350,-20 500,60 L500,100 L0,100 Z" fill="#0D50E8" />
          <path d="M0,70 C200,130 300,10 500,80 L500,100 L0,100 Z" fill="#10B981" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
};
