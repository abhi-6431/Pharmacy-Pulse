import React from 'react';

export function BrandLogo({ dark = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const titleSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} rounded-xl bg-gradient-to-br from-[#087F5B] to-[#12B886] flex items-center justify-center shadow-md shadow-[#087F5B]/20 ring-1 ring-white/20`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5 text-white"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${titleSize} font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#101C2C]'
          }`}
        >
          Pharmacy<span className="text-[#12B886]">Pulse</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-wider mt-0.5 ${
            dark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Campus Dispensary
        </span>
      </div>
    </div>
  );
}
