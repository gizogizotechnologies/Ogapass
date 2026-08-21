import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Award, 
  MapPin, 
  Phone, 
  Mail, 
  Briefcase, 
  Star, 
  ShieldCheck, 
  Edit, 
  LogOut,
  User
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BottomNav } from '../../components/common/BottomNav';

export const MasterProfilePage: React.FC = () => {
  const { currentMaster, setCurrentMaster, showToast, setRole } = useApp();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [workshopName, setWorkshopName] = useState(currentMaster.workshopName || 'Sani Sanitary & Plumbing Works');
  const [bio, setBio] = useState(currentMaster.bio);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentMaster(prev => ({
      ...prev,
      workshopName,
      bio
    }));
    setIsEditing(false);
    showToast('Master profile updated successfully!', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto relative pb-24 shadow-2xl">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-6 pb-3 sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-black text-slate-900 leading-tight">
            Master Profile
          </h1>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
        >
          <Edit className="w-3.5 h-3.5" />
          <span>{isEditing ? 'Cancel' : 'Edit'}</span>
        </button>
      </div>

      <main className="p-4 space-y-4 flex-1">
        {/* Profile Avatar Card */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm text-center space-y-3">
          <div className="relative inline-block">
            <img
              src={currentMaster.avatarUrl}
              alt={currentMaster.fullName}
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md ring-4 ring-emerald-100 mx-auto"
            />
            <span className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            </span>
          </div>

          <div>
            <h2 className="text-xl font-black text-slate-900 leading-tight">
              {currentMaster.fullName}
            </h2>
            <p className="text-xs font-bold text-blue-600 mt-0.5">
              🔧 {currentMaster.specialistTitle}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              📍 {currentMaster.location}
            </p>
          </div>

          <div className="flex justify-center gap-2 pt-2">
            <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>{currentMaster.tier} Master Tier</span>
            </span>
            <span className="px-3 py-1 bg-blue-50 border border-blue-200 text-blue-800 rounded-full text-xs font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Assessor</span>
            </span>
          </div>
        </div>

        {/* Edit Form or View Info */}
        {isEditing ? (
          <form onSubmit={handleSave} className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Edit Workshop Details
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Workshop / Enterprise Name
              </label>
              <input
                type="text"
                value={workshopName}
                onChange={(e) => setWorkshopName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-3 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                About / Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40 leading-relaxed font-medium"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-2xl shadow-md transition"
            >
              Save Changes
            </button>
          </form>
        ) : (
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Workshop Name</span>
              <p className="text-sm font-bold text-slate-900">{workshopName}</p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">About</span>
              <p className="text-xs text-slate-600 leading-relaxed">{bio}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Email:</span>
                <span className="font-semibold text-slate-900">{currentMaster.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone:</span>
                <span className="font-semibold text-slate-900">{currentMaster.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Experience:</span>
                <span className="font-semibold text-slate-900">{currentMaster.experienceYears} Years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Works Verified:</span>
                <span className="font-semibold text-emerald-700">{currentMaster.worksVerifiedCount} Practical Jobs</span>
              </div>
            </div>
          </div>
        )}

        {/* Switch to Apprentice Mode Button */}
        <div className="pt-2">
          <button
            onClick={() => {
              setRole('apprentice');
              navigate('/apprentice/dashboard');
            }}
            className="w-full py-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold text-xs rounded-2xl flex items-center justify-center gap-2 transition"
          >
            <User className="w-4 h-4" />
            <span>Switch to Apprentice View (Aliyu Ibrahim)</span>
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};
