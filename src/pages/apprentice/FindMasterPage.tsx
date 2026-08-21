import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Scissors, 
  Wrench, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Star, 
  Clock, 
  Grid,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BottomNav } from '../../components/common/BottomNav';

export const FindMasterPage: React.FC = () => {
  const { masters, sendConnectionRequest, showToast } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrade, setSelectedTrade] = useState('All');

  const trades = [
    { name: 'All', icon: Grid },
    { name: 'Plumbing', icon: Wrench },
    { name: 'Electrical Work', icon: Zap },
    { name: 'Barbering', icon: Scissors },
    { name: 'Tailoring', icon: Sparkles },
    { name: 'Automobile Mechanics', icon: Wrench },
  ];

  const filteredMasters = masters.filter(m => {
    const matchesTrade = selectedTrade === 'All' || m.trade.toLowerCase() === selectedTrade.toLowerCase();
    const matchesSearch = searchQuery === '' || 
      m.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.trade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTrade && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto relative pb-20 shadow-2xl">
      {/* Top Header */}
      <div className="pt-6 px-4 pb-2 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
            aria-label="Back"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-black text-slate-900 leading-tight">
              Connect With a Master
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Find skilled and verified masters near you. Learn from the best.
            </p>
          </div>
        </div>

        {/* Search & Filter Bar matching UI */}
        <div className="flex items-center gap-2 mt-4">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by skill or name"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
            />
          </div>
          <button 
            onClick={() => showToast('Filters: Sorted by verified masters nearest to Jos North', 'info')}
            className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 hover:bg-slate-100 flex items-center gap-1.5 text-xs font-bold shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>

        {/* Trade Filter Circles matching UI */}
        <div className="flex items-center gap-3 overflow-x-auto py-3 no-scrollbar">
          {trades.map((t) => {
            const Icon = t.icon;
            const isSelected = selectedTrade === t.name;
            return (
              <button
                key={t.name}
                onClick={() => setSelectedTrade(t.name)}
                className="flex flex-col items-center gap-1 shrink-0"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-bold ${isSelected ? 'text-blue-600' : 'text-slate-600'}`}>
                  {t.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Location Banner matching UI */}
        <div className="flex items-center justify-between p-3 bg-blue-50/80 border border-blue-100 rounded-2xl mt-1">
          <div className="flex items-center gap-2 text-xs">
            <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
            <div>
              <span className="text-[10px] font-semibold text-slate-500 block">My Location</span>
              <span className="font-bold text-slate-900">Jos North, Plateau State</span>
            </div>
          </div>
          <button 
            onClick={() => showToast('Location set to Jos North (Plateau State pilot)', 'info')}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            Change
          </button>
        </div>
      </div>

      {/* Recommended Masters List matching UI */}
      <div className="px-4 py-4 space-y-3 flex-1">
        <div className="flex justify-between items-center">
          <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider">
            Recommended Masters ({filteredMasters.length})
          </h2>
          <span className="text-[11px] font-bold text-blue-600">See all</span>
        </div>

        {filteredMasters.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <Users className="w-10 h-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-semibold">No masters found matching criteria</p>
          </div>
        ) : (
          filteredMasters.map((master) => (
            <div
              key={master.id}
              className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm hover:shadow-md transition space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <img
                      src={master.avatarUrl}
                      alt={master.fullName}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-100 shadow-sm"
                    />
                    {master.isVerified && (
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-black text-slate-900">{master.fullName}</h3>
                    </div>
                    
                    <div className="flex items-center gap-1 text-[11px] text-blue-600 font-bold mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      <span>Verified Master</span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-slate-600 mt-1">
                      <div className="flex items-center text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 mr-0.5" />
                        <span>{master.rating}</span>
                      </div>
                      <span className="text-slate-400">({master.reviewCount} reviews)</span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1.5">
                      <span>🔧 {master.trade}</span>
                      <span>📍 {master.location.split(',')[0]}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      🕒 {master.experienceYears} years experience
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Available
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1">{master.distance || '1.2 km away'}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => navigate(`/apprentice/master/${master.id}`)}
                  className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition"
                >
                  View Profile
                </button>
                <button
                  onClick={() => sendConnectionRequest(master.id)}
                  className="py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold transition"
                >
                  Connect
                </button>
              </div>
            </div>
          ))
        )}

        {/* Bottom Banner matching UI */}
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-4 flex items-center justify-between mt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-900 leading-snug">
                Can't find the right master?
              </h4>
              <p className="text-[10px] text-slate-600 mt-0.5">
                Request a master and we'll help connect you.
              </p>
            </div>
          </div>
          <button
            onClick={() => showToast('Master connection request recorded for admin dispatch', 'success')}
            className="px-3 py-2 bg-white hover:bg-slate-50 border border-blue-600 text-blue-600 font-bold rounded-xl text-xs shrink-0 transition shadow-sm"
          >
            Request Master
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
