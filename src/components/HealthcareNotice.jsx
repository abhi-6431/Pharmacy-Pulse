import React from 'react';
import { ShieldAlert } from 'lucide-react';

export function HealthcareNotice({ compact = false, className = '' }) {
  return (
    <div
      role="note"
      aria-label="Academic Prototype Healthcare Notice"
      className={`rounded-2xl border border-[#087F5B]/20 bg-[#D3F9E7]/45 backdrop-blur-sm ${
        compact ? 'px-4 py-2.5' : 'px-5 py-3.5'
      } ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg bg-[#087F5B]/10 text-[#087F5B] flex items-center justify-center">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <div className="text-xs sm:text-[13px] leading-relaxed text-[#263238]">
          <span className="font-semibold text-[#087F5B]">Academic Prototype Notice: </span>
          Availability information is illustrative and must be verified by pharmacy staff.
          Pharmacy Pulse does not provide medical advice, diagnosis, dosage guidance, or
          medicine recommendations.
        </div>
      </div>
    </div>
  );
}
