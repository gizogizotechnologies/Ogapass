import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  isWhite?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  size = 'md', 
  showTagline = false,
  className = '',
  isWhite = false
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const titleSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl'
  };

  const subSizes = {
    sm: 'text-[9px] tracking-widest',
    md: 'text-[11px] tracking-[0.25em]',
    lg: 'text-[13px] tracking-[0.3em]',
    xl: 'text-sm tracking-[0.35em]'
  };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Interlocking stylized OP logo */}
      <div className={`relative ${iconSizes[size]} mb-1 flex items-center justify-center`}>
        <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
          {/* Left O ring */}
          <circle cx="42" cy="50" r="32" stroke="#0D50E8" strokeWidth="16" />
          {/* Checkmark inside O */}
          <path d="M30 50L39 59L55 42" stroke="#10B981" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Right P loop and stem */}
          <path d="M68 20V80" stroke="#0D50E8" strokeWidth="16" strokeLinecap="round" />
          <path d="M68 20H84C95.0457 20 104 28.9543 104 40C104 51.0457 95.0457 60 84 60H68" stroke="#10B981" strokeWidth="16" strokeLinecap="round" />
          
          {/* ID badge inside P */}
          <rect x="74" y="32" width="20" height="14" rx="3" fill="#0D50E8" />
          <circle cx="80" cy="39" r="2.5" fill="white" />
          <path d="M85 36H90M85 41H89" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="text-center">
        <h1 className={`font-black tracking-tight leading-none ${titleSizes[size]} ${isWhite ? 'text-white' : 'text-slate-900'}`}>
          Oga<span className="text-[#0D50E8]">Pass</span>
        </h1>
        <p className={`font-bold uppercase text-slate-800 ${subSizes[size]} mt-0.5 ${isWhite ? 'text-slate-200' : 'text-slate-700'}`}>
          SKILL PASSPORT
        </p>
      </div>

      {showTagline && (
        <div className="flex items-center gap-2 mt-2 font-bold text-sm">
          <span className="text-[#0D50E8]">Learn.</span>
          <span className="text-[#10B981]">Prove.</span>
          <span className="text-[#F97316]">Grow.</span>
        </div>
      )}
    </div>
  );
};
