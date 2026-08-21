import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { UserCheck, Briefcase, Shield, RefreshCw, ChevronDown, ChevronUp, Radio } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const RoleSwitcherBar: React.FC = () => {
  const { role, setRole, resetAllData, currentUser } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === 'apprentice') {
      navigate('/apprentice/dashboard');
    } else if (newRole === 'master') {
      navigate('/master/dashboard');
    } else if (newRole === 'employer') {
      navigate('/verify');
    } else if (newRole === 'admin') {
      navigate('/admin');
    }
  };

  if (collapsed) {
    return (
      <div className="fixed top-2 right-2 z-50">
        <button
          onClick={() => setCollapsed(false)}
          className="bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg border border-slate-700 flex items-center gap-1.5 hover:bg-slate-800 transition"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="uppercase">{role}</span>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <aside aria-label="Account Switcher" className="sticky top-0 z-50 bg-slate-950 text-white text-xs px-3 py-2 shadow-md flex flex-wrap items-center justify-between gap-2 border-b border-slate-800">
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 bg-emerald-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          <Radio className="w-2.5 h-2.5 animate-pulse" />
          <span>LIVE ENGINE</span>
        </span>
        <span className="hidden sm:inline text-slate-400 text-[11px]">
          Session: <strong className="text-white">{currentUser?.fullName || 'Aliyu Ibrahim'}</strong>
        </span>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
        {/* Apprentice */}
        <button
          onClick={() => handleRoleChange('apprentice')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition font-semibold text-[11px] ${
            role === 'apprentice' 
              ? 'bg-blue-600 text-white shadow' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Apprentice</span>
        </button>

        {/* Master */}
        <button
          onClick={() => handleRoleChange('master')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition font-semibold text-[11px] ${
            role === 'master' 
              ? 'bg-emerald-600 text-white shadow' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Master</span>
        </button>

        {/* Employer */}
        <button
          onClick={() => handleRoleChange('employer')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition font-semibold text-[11px] ${
            role === 'employer' 
              ? 'bg-amber-600 text-white shadow' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Employer</span>
        </button>

        {/* Admin */}
        <button
          onClick={() => handleRoleChange('admin')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition font-semibold text-[11px] ${
            role === 'admin' 
              ? 'bg-rose-600 text-white shadow' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Admin</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={resetAllData}
          title="Reset Database to Seed State"
          className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded transition flex items-center gap-1 text-[10px]"
        >
          <RefreshCw className="w-3 h-3" />
          <span className="hidden md:inline">Reset DB</span>
        </button>

        <button
          onClick={() => setCollapsed(true)}
          title="Minimize bar"
          className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded transition"
        >
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
