import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Lock, Eye, EyeOff, Building, Wrench, MapPin, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useApp } from '../context/AppContext';

export const MasterSignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { registerMaster, showToast } = useApp();

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [workshopName, setWorkshopName] = useState('');
  const [trade, setTrade] = useState('Plumbing');
  const [location, setLocation] = useState('Jos North, Plateau State');
  const [experienceYears, setExperienceYears] = useState(8);
  const [bio, setBio] = useState('');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!fullName || !email || !phone || !workshopName) {
        showToast('Please complete all workshop fields', 'error');
        return;
      }
      setStep(2);
    } else {
      registerMaster({
        fullName,
        email,
        phone: `+234 ${phone}`,
        password,
        trade,
        workshopName,
        location,
        experienceYears,
        bio: bio || `Master ${fullName}, leading ${workshopName} in ${location}. Dedicated to mentoring apprentices.`
      });
      showToast('Master Workshop account created successfully! Welcome.', 'success');
      navigate('/master/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between max-w-md mx-auto relative overflow-hidden shadow-2xl">
      <div className="pt-6 px-6">
        <button
          onClick={() => step > 1 ? setStep(1) : navigate(-1)}
          className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="mt-1 flex flex-col items-center">
          <BrandLogo size="sm" />
        </div>
      </div>

      <div className="px-6 py-4 flex-1">
        <div className="text-center my-4">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Master Artisan <span className="text-emerald-600">Registration</span>
          </h2>
          <p className="text-slate-600 text-xs mt-1 font-medium">
            Register your workshop and start verifying apprentice skills.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {step === 1 ? (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Master Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Master Muhammad Sani"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Workshop / Business Name</label>
                <div className="relative">
                  <Building className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={workshopName}
                    onChange={(e) => setWorkshopName(e.target.value)}
                    placeholder="e.g. Sani Sanitary & Pipe Works"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Phone Number</label>
                <div className="flex rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden focus-within:ring-2 focus-within:ring-emerald-600/40">
                  <div className="flex items-center gap-1 px-3 py-3 bg-slate-100 border-r border-slate-200 text-xs font-bold text-slate-700">
                    <span>🇳🇬 +234</span>
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="802 000 0000"
                    className="w-full py-3 px-3 bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-10 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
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
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Primary Trade / Specialty</label>
                <select
                  value={trade}
                  onChange={(e) => setTrade(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                >
                  {trades.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Workshop Location</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Jos North, Plateau State"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Years of Practical Experience</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">About Your Workshop</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Describe your specialties and training approach..."
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition mt-4"
          >
            <span>{step === 1 ? 'Next: Workshop Details' : 'Complete Master Registration'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="h-10 w-full relative">
        <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,40 C150,120 350,-20 500,60 L500,100 L0,100 Z" fill="#0D50E8" />
          <path d="M0,70 C200,130 300,10 500,80 L500,100 L0,100 Z" fill="#10B981" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
};
