import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MoreVertical, 
  CheckCircle2, 
  Award, 
  MessageSquare, 
  Phone, 
  Share2, 
  Star, 
  Briefcase, 
  ShieldCheck, 
  Video,
  Calendar,
  Clock,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BottomNav } from '../../components/common/BottomNav';

export const MasterDetailPage: React.FC = () => {
  const { masterId } = useParams<{ masterId: string }>();
  const { masters, sendConnectionRequest, showToast, apprenticeships, apprentice, role } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'About' | 'Skills' | 'Reviews' | 'Portfolio'>('About');

  const master = masters.find(m => m.id === masterId) || masters[0];

  const hasApprenticeship = apprenticeships.some(
    a => a.masterId === master.id && a.apprenticeId === apprentice.id
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto relative pb-24 shadow-2xl">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => showToast('Profile link copied to clipboard', 'info')}
            className="p-2 -mr-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <MoreVertical className="w-6 h-6" />
          </button>
        </div>

        {/* Master Profile Card matching UI */}
        <div className="flex items-start justify-between gap-4 mt-2">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <img
                src={master.avatarUrl}
                alt={master.fullName}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md ring-2 ring-emerald-100"
              />
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl font-black text-slate-900 leading-tight">
                  {master.fullName}
                </h1>
                {master.isVerified && (
                  <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-50 shrink-0" />
                )}
              </div>

              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 mt-1">
                <CheckCircle2 className="w-3 h-3 text-blue-600" />
                <span>Verified Master</span>
              </div>

              <p className="text-xs font-bold text-slate-600 mt-1">
                🔧 {master.specialistTitle}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                📍 {master.location}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                📅 Joined May 2025
              </p>
            </div>
          </div>

          {/* Master Level Elite Badge */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5 text-center shrink-0">
            <div className="w-7 h-7 mx-auto bg-emerald-600 text-white rounded-full flex items-center justify-center mb-1">
              <Award className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-bold text-slate-500 block">Master Level</span>
            <span className="text-xs font-black text-emerald-700 block">{master.tier}</span>
            <span className="text-[8px] text-emerald-600 mt-0.5 block">Top 10% Masters</span>
          </div>
        </div>

        {/* 3 Action Buttons matching UI */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-2">
          <button
            onClick={() => navigate('/apprentice/messages')}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl shadow-sm transition"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Message</span>
          </button>

          <button
            onClick={() => showToast(`Calling Master ${master.fullName} at ${master.phone}`, 'info')}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-2xl transition"
          >
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span>Call</span>
          </button>

          <button
            onClick={() => showToast('Master profile link copied to clipboard', 'success')}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-2xl transition"
          >
            <Share2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Share Profile</span>
          </button>
        </div>

        {/* 4 Stat Boxes matching UI */}
        <div className="grid grid-cols-4 gap-2 mt-4 text-center">
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-2">
            <Briefcase className="w-4 h-4 mx-auto text-emerald-600 mb-0.5" />
            <span className="text-sm font-black text-slate-900 block">{master.worksRecordedCount}</span>
            <span className="text-[9px] text-slate-500 font-semibold block">Works Recorded</span>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-2">
            <ShieldCheck className="w-4 h-4 mx-auto text-blue-600 mb-0.5" />
            <span className="text-sm font-black text-slate-900 block">{master.worksVerifiedCount}</span>
            <span className="text-[9px] text-slate-500 font-semibold block">Verified Works</span>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-2">
            <Star className="w-4 h-4 mx-auto text-purple-600 fill-purple-100 mb-0.5" />
            <span className="text-sm font-black text-slate-900 block">{master.rating}</span>
            <span className="text-[9px] text-slate-500 font-semibold block">Average Rating</span>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-2">
            <Award className="w-4 h-4 mx-auto text-amber-500 mb-0.5" />
            <span className="text-sm font-black text-slate-900 block">2</span>
            <span className="text-[9px] text-slate-500 font-semibold block">Badges Earned</span>
          </div>
        </div>
      </div>

      {/* Tabs matching UI */}
      <div className="bg-white border-b border-slate-200 flex px-4">
        {['About', 'Skills & Services', 'Reviews (12)', 'Portfolio'].map((tabName) => {
          const key = tabName.split(' ')[0] as any;
          const isSelected = activeTab === key;
          return (
            <button
              key={tabName}
              onClick={() => setActiveTab(key)}
              className={`py-3 px-3 text-xs font-bold transition border-b-2 ${
                isSelected
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tabName}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="px-4 py-4 space-y-4 flex-1">
        {activeTab === 'About' && (
          <>
            {/* About Me Card */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                About Me
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {master.bio}
              </p>

              {/* Trait Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {master.tags.map((tag) => (
                  <div key={tag} className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100 text-[11px] font-bold text-slate-700 justify-center">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Card */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Skills & Specialties
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {master.skills.map((s) => (
                  <div key={s} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate">{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Review */}
            {master.reviews && master.reviews.length > 0 && (
              <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-2.5">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    Recent Reviews
                  </h3>
                  <span className="text-[11px] font-bold text-blue-600">View all</span>
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <img
                    src={master.reviews[0].authorAvatar}
                    alt={master.reviews[0].authorName}
                    className="w-10 h-10 rounded-full object-cover border border-slate-100"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-900">{master.reviews[0].authorName}</h4>
                      <span className="text-[10px] text-slate-400">{master.reviews[0].date}</span>
                    </div>
                    <div className="flex text-amber-400 text-xs my-0.5">
                      {'★'.repeat(5)}
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      "{master.reviews[0].comment}"
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'Skills' && (
          <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-2">
            <h3 className="text-xs font-black text-slate-900 mb-3">All Verified Services</h3>
            {master.skills.map((s, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-800">
                <span>{s}</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Certified</span>
              </div>
            ))}
          </div>
        )}

        {/* Availability Banner matching UI */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Availability</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 live-badge" />
              <span className="text-xs font-bold text-slate-900">{master.availability}</span>
            </div>
          </div>
          <button
            onClick={() => showToast('Calendar appointment booking coming soon', 'info')}
            className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>Set Availability</span>
          </button>
        </div>

        {/* Primary Floating Action Button matching UI */}
        <div className="pt-2">
          {hasApprenticeship ? (
            <button
              onClick={() => {
                showToast(`You are already linked with Master ${master.fullName}`, 'info');
                navigate('/apprentice/history');
              }}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Connected with {master.fullName.split(' ')[0]}</span>
            </button>
          ) : (
            <button
              onClick={() => sendConnectionRequest(master.id)}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition active:scale-[0.99]"
            >
              <Video className="w-5 h-5" />
              <span>Record Work with {master.fullName.split(' ')[0]}</span>
            </button>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
